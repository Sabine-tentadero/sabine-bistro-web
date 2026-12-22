// Páginas por categoría de la carta (22-dic-2026): mariscos, hamburguesas y las que vengan. Las arma
// src/components/PaginaCategoria.tsx con el diseño de /carnes. Precios y variantes salen de la carta
// (carta-sabine.json y su traducción): aquí solo van nombres y descripciones pensadas para cada página.
import type { Lang } from "@/contexts/LanguageContext";
import type { ReserveLocation } from "@/lib/gtm";
import { cartaPara, type ItemCarta } from "@/lib/carta";
import type { CartaKey } from "@/data/menuCartas";

type T = Record<Lang, string>;

/** El plato de la carta en los dos idiomas (mismo precio; etiquetas de variantes traducidas).
 *  Si el nombre cambia en la carta, la compilación falla y avisa. */
export function platoCarta(nombreEs: string, { sinPrecio = false } = {}): Record<Lang, ItemCarta> {
  const ubicar = (lang: Lang) => cartaPara(lang).cartas.flatMap((p) => p.secciones).flatMap((s) => s.items);
  const es = ubicar("es");
  const i = es.findIndex((x) => x.nombre === nombreEs);
  if (i < 0) throw new Error(`Página de categoría: "${nombreEs}" no está en la carta`);
  if (!sinPrecio && es[i].precio == null && !es[i].precios?.length) throw new Error(`Página de categoría: "${nombreEs}" no tiene precio`);
  return { es: es[i], en: ubicar("en")[i] };
}

export interface PlatoCategoria {
  item: Record<Lang, ItemCarta>;
  nombre: T;
  desc: T;
}

export interface FotoCategoria {
  src: string; // nombre del archivo en public/<carpeta>/, sin extensión (hay <src>.webp de 900 px y <src>-600.webp)
  alt: T;
}

export interface SeccionCategoria {
  id: string;
  titulo: T;
  desc: T;
  platos: PlatoCategoria[];
  fotos: FotoCategoria[];
}

export interface Resena {
  nombre: string;
  fecha: string;
  texto: string;
}

export interface PaginaCategoriaConfig {
  key: CartaKey;
  ruta: T;
  carpeta: string;
  hero: FotoCategoria;
  og: string;
  cocina: Record<Lang, string[]>;
  track: { hero: ReserveLocation; menu: ReserveLocation };
  textos: Record<
    Lang,
    {
      title: string;
      description: string;
      kicker: string;
      h1: string;
      lead: string;
      destacado: string;
      verPlatos: string;
      resenasT: string;
      faq: [string, string][];
    }
  >;
  secciones: SeccionCategoria[];
  resenas: Record<Lang, Resena[]>;
}

const precios = (p: PlatoCategoria) => {
  const i = p.item.es;
  return i.precio != null ? [i.precio] : (i.precios ?? []).map((v) => v.precio);
};
/** Precio más bajo y más alto de una lista de platos (los de precio del día no cuentan). */
export const rango = (platos: PlatoCategoria[]): [number, number] => {
  const todos = platos.flatMap(precios);
  return [Math.min(...todos), Math.max(...todos)];
};
