/**
 * Captura click IDs y UTMs de la URL de aterrizaje, los persiste en localStorage
 * con TTL 90 días, y los inyecta como query params al abrir el widget Precompro.
 *
 * Por qué existe:
 * - sabinebistro.com abre el widget en dominio externo (sabine.precompro.com).
 * - Cross-domain linker de GA4 preserva la sesión, pero NO gclid/fbclid/utm_*.
 * - Precompro habilitó (2026-08-26) capturar params del widget URL y devolverlos
 *   en el webhook bajo objeto `Attribution`, PERO solo si sabinebistro.com se los
 *   inyecta al link — no hay auto-magia cross-domain para click IDs.
 *
 * Este módulo hace exactamente eso:
 * 1. capture(): lee params relevantes del window.location.search y guarda en LS
 * 2. buildPrecomproUrl(base): construye URL con los params guardados concatenados
 * 3. usePrecomproUrl(): hook React que retorna la URL siempre actualizada.
 *    Necesario porque buildPrecomproUrl() llamado inline en JSX corre en render
 *    ANTES de que useEffect capture attribution — el href quedaba congelado con
 *    la base sin params (bug hasta 2026-08-27).
 *
 * Consumido por: HeroSection, Footer, Navbar, ReservationSection.
 */

import { useEffect, useState, type MouseEvent } from "react";

const STORAGE_KEY = 'sabine_attribution_v1';
const TTL_MS = 90 * 24 * 60 * 60 * 1000; // 90 días (matches Google Ads lookback window)

// Params relevantes para atribución paga.
// Ordenados por prioridad Google (gclid > gbraid > wbraid), luego Meta, Microsoft, UTMs.
const ATTRIBUTION_PARAMS = [
  'gclid',
  'gbraid',
  'wbraid',
  'fbclid',
  'msclkid',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
] as const;

type AttributionParam = typeof ATTRIBUTION_PARAMS[number];

interface StoredAttribution {
  params: Partial<Record<AttributionParam, string>>;
  savedAt: number; // epoch ms
}

function safeGetStorage(): Storage | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function readStored(): StoredAttribution | null {
  const ls = safeGetStorage();
  if (!ls) return null;
  try {
    const raw = ls.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredAttribution;
    if (!parsed || typeof parsed.savedAt !== 'number') return null;
    if (Date.now() - parsed.savedAt > TTL_MS) {
      ls.removeItem(STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function writeStored(params: Partial<Record<AttributionParam, string>>): void {
  const ls = safeGetStorage();
  if (!ls) return;
  try {
    const payload: StoredAttribution = { params, savedAt: Date.now() };
    ls.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // quota exceeded / disabled — silently no-op
  }
}

/**
 * Lee window.location.search y persiste los params relevantes.
 * last-touch: si en la URL actual viene algún param de atribución, sobrescribe
 * todo lo guardado (comportamiento estándar Google Ads last-click).
 */
export function captureAttribution(): void {
  if (typeof window === 'undefined') return;
  const search = new URLSearchParams(window.location.search);
  const found: Partial<Record<AttributionParam, string>> = {};
  let hasAny = false;
  for (const key of ATTRIBUTION_PARAMS) {
    const v = search.get(key);
    if (v) {
      found[key] = v;
      hasAny = true;
    }
  }
  if (hasAny) writeStored(found);
}

/**
 * Valor de `source` para Precompro según el clic guardado (2026-10-25).
 *
 * Precompro clasifica el origen de la reserva (su campo `referrer`, el ícono de su
 * panel de métricas) con el parámetro `source` del enlace. Sin él, todo lo que entra
 * desde la web queda como "Web", aunque venga de un anuncio de Google o de la bio de
 * Instagram. No cambia nuestra medición (que usa el clic), solo lo que muestra su panel.
 * Misma regla que sabine-reservas/src/lib/channel.ts (isMetaPaidAttribution).
 */
function precomproSource(params: Partial<Record<AttributionParam, string>>): string | null {
  if (params.gclid || params.gbraid || params.wbraid) return 'googleads';
  if (!params.fbclid) return null;
  const medium = (params.utm_medium ?? '').toLowerCase();
  const metaPaid = ['paid', 'paid_social', 'cpc', 'ppc'].includes(medium) || /^\d{10,}$/.test(params.utm_campaign ?? '');
  if (metaPaid) return 'metaads';
  if (params.utm_content === 'link_in_bio' || params.utm_source === 'ig') return 'instagram';
  return 'metaads';
}

/**
 * Construye URL del widget Precompro concatenando los params de atribución
 * guardados y el `source` que entiende Precompro. Si no hay nada guardado,
 * devuelve la base tal cual.
 */
export function buildPrecomproUrl(base: string = 'https://sabine.precompro.com/'): string {
  const stored = readStored();
  if (!stored || !stored.params) return base;
  const url = new URL(base);
  for (const [key, value] of Object.entries(stored.params)) {
    if (value) url.searchParams.set(key, value);
  }
  const source = precomproSource(stored.params);
  if (source) url.searchParams.set('source', source);
  return url.toString();
}

/**
 * Hook React que devuelve la URL del widget Precompro con los params de atribución
 * inyectados. Actualiza el state después del mount para que localStorage ya haya
 * sido llenado por captureAttribution().
 *
 * Combinar con `refreshPrecomproHrefOnClick` en el onClick del <a> para cubrir el
 * caso donde el usuario navega interno y adquiere nuevos params entre mount y click.
 */
export function usePrecomproUrl(base: string = 'https://sabine.precompro.com/'): string {
  const [url, setUrl] = useState<string>(base);
  useEffect(() => {
    captureAttribution(); // idempotente · asegura LS actualizado antes de leer
    setUrl(buildPrecomproUrl(base));
  }, [base]);
  return url;
}

/**
 * Handler onClick que actualiza el href del <a> al momento del click con los
 * params de atribución más recientes en localStorage. Cubre el edge case de
 * left-click después de una re-captura (ej. ScrollToTop en route change).
 *
 * Conserva el parámetro `_gl` (fix 2026-10-05): el linker entre dominios de GA4
 * (GTM-5SDTJZPJ) lo agrega al href en el mousedown, antes de este click. Al
 * reconstruir el href se perdía → el widget creaba un client_id de GA4 distinto
 * al del sitio y el `ga_client_id` que guarda Precompro no servía para cruzar.
 */
export function refreshPrecomproHrefOnClick(
  e: MouseEvent<HTMLAnchorElement>,
  base: string = 'https://sabine.precompro.com/'
): void {
  const next = new URL(buildPrecomproUrl(base));
  try {
    const gl = new URL(e.currentTarget.href).searchParams.get('_gl');
    if (gl) next.searchParams.set('_gl', gl);
  } catch {
    // href inválido · seguimos sin _gl
  }
  e.currentTarget.href = next.toString();
}

/** Parámetros de atribución guardados (última visita con origen), o {} si no hay. */
export function getStoredAttributionParams(): Partial<Record<string, string>> {
  return readStored()?.params ?? {};
}
