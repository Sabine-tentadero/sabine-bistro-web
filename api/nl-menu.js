// Elección de platos de NEW LIGHT: lee y escribe la hoja "NEW LIGHT 2026 · Elección de platos".
// GET  /api/nl-menu?r=CODIGO  → reserva, comensales y lo ya elegido.
// POST /api/nl-menu {r, lang, comentarios, comensales:[{nombre, infantil?, canape, entrada, fuerte, postre, alergias}]}
// Cada reserva tiene filas fijas en "Elecciones" (columna "Primera fila" de "Reservas"): un envío solo toca las suyas.
import { createSign } from "node:crypto";

export const MENU_ES = {
  canape: {
    "cono-camarones": "Cono crujiente de camarones, aguacate y salsa Marie Rose picante",
    "tostada-cabra": "Tostada de queso de cabra y durazno",
  },
  entrada: {
    "tartar-res": "Tartar de res y masa madre",
    "crudo-pescado": "Crudo de pescado, aguacate, ají dulce y cítricos",
    zanahorias: "Zanahorias rostizadas sobre yogur de maracuyá, almendras tostadas, rúgula y vinagreta cítrica",
    portobello: "Portobello relleno de espinaca y crema de quesos, gratinado con parmesano",
  },
  fuerte: {
    pesca: "Filete de pesca fresca, ikura bearnesa y ensalada de hinojo y pomelo",
    entrecot: "Entrecot a la parrilla, pommes frites, mantequilla Café de Paris y jus de res",
    langostinos: "Langostinos encocados y cremoso de orzo al limón",
    coliflor: "Steak de coliflor rostizado sobre hummus de garbanzos, salsa de yogur y aceite de hierbas",
    "orzo-hongos": "Orzo cremoso al parmesano, mix de hongos salteados y aceite de trufa",
  },
  postre: {
    chocolate: "Chocolate en 3 texturas",
    "tarta-vasca": "Tarta vasca de coco",
  },
};
const TIEMPOS = ["canape", "entrada", "fuerte", "postre"];
// Niños: la cocina prepara un menú aparte; en la hoja va este texto en los 4 tiempos.
export const INFANTIL = "Menú infantil";

// 27-dic-2026 23:59 hora de Bogotá.
const CIERRE = Date.parse(process.env.NL_MENU_CIERRE || "2026-12-28T04:59:00Z");
const SHEET = process.env.NL_MENU_SHEET_ID;
const API = "https://sheets.googleapis.com/v4/spreadsheets";

let tokenCache = { token: "", exp: 0 };

async function googleToken() {
  if (tokenCache.exp > Date.now() + 60_000) return tokenCache.token;
  const email = process.env.GOOGLE_SA_EMAIL;
  const key = (process.env.GOOGLE_SA_PRIVATE_KEY || "").replace(/\\n/g, "\n");
  const now = Math.floor(Date.now() / 1000);
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const unsigned = `${b64({ alg: "RS256", typ: "JWT" })}.${b64({
    iss: email,
    scope: "https://www.googleapis.com/auth/spreadsheets",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  })}`;
  const firma = createSign("RSA-SHA256").update(unsigned).sign(key, "base64url");
  const r = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${unsigned}.${firma}` }),
  });
  if (!r.ok) throw new Error(`token ${r.status}`);
  const j = await r.json();
  tokenCache = { token: j.access_token, exp: Date.now() + j.expires_in * 1000 };
  return j.access_token;
}

async function sheets(path, init = {}) {
  const r = await fetch(`${API}/${SHEET}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${await googleToken()}`, "Content-Type": "application/json" },
  });
  if (!r.ok) throw new Error(`sheets ${r.status} ${await r.text()}`);
  return r.json();
}

const rango = (a1) => encodeURIComponent(a1);

// Reservas: A Código · B Reserva · C Personas · D Niños · E Correo · F Pago confirmado · G Primera fila
// H Enlace ES · I Enlace EN · J Respondió · K Última respuesta · L Comentarios
async function buscarReserva(codigo) {
  const { values = [] } = await sheets(`/values/${rango("Reservas!A2:L")}`);
  const i = values.findIndex((f) => (f[0] || "").trim() === codigo);
  if (i < 0) return null;
  const f = values[i];
  return {
    fila: i + 2,
    nombre: f[1] || "",
    personas: Number(f[2]) || 0,
    primera: Number(f[6]) || 0,
    comentarios: f[11] || "",
  };
}

// Elecciones: A Código · B Reserva · C Comensal · D Nombre · E Canapé · F Entrada · G Fuerte · H Postre · I Alergias · J Actualizado
const filaElecciones = (res) => `Elecciones!A${res.primera}:J${res.primera + res.personas - 1}`;

const idDe = (tiempo, texto) => Object.keys(MENU_ES[tiempo]).find((id) => MENU_ES[tiempo][id] === texto) || "";

const limpiar = (s, max) => String(s ?? "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, max);

const ahoraBogota = () =>
  new Date(Date.now() - 5 * 3600_000).toISOString().replace("T", " ").slice(0, 16);

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Robots-Tag", "noindex, nofollow");
  try {
    const codigo = limpiar(req.method === "GET" ? req.query.r : req.body?.r, 20).toUpperCase();
    if (!/^[A-Z0-9]{6,20}$/.test(codigo)) return res.status(404).json({ error: "reserva" });
    const reserva = await buscarReserva(codigo);
    if (!reserva || !reserva.personas || !reserva.primera) return res.status(404).json({ error: "reserva" });
    const abierto = Date.now() < CIERRE;

    if (req.method === "GET") {
      const { values = [] } = await sheets(`/values/${rango(filaElecciones(reserva))}`);
      const comensales = Array.from({ length: reserva.personas }, (_, i) => {
        const f = values[i] || [];
        if (f[4] === INFANTIL)
          return { nombre: f[3] || "", infantil: true, canape: "", entrada: "", fuerte: "", postre: "", alergias: f[8] || "" };
        return {
          nombre: f[3] || "",
          canape: idDe("canape", f[4]),
          entrada: idDe("entrada", f[5]),
          fuerte: idDe("fuerte", f[6]),
          postre: idDe("postre", f[7]),
          alergias: f[8] || "",
        };
      });
      const respondio = values.some((f) => f && f[9]);
      return res.status(200).json({
        reserva: reserva.nombre,
        personas: reserva.personas,
        comentarios: reserva.comentarios,
        comensales,
        respondio,
        abierto,
        cierre: new Date(CIERRE).toISOString(),
      });
    }

    if (req.method !== "POST") return res.status(405).json({ error: "metodo" });
    if (!abierto) return res.status(403).json({ error: "cerrado" });

    const lista = Array.isArray(req.body?.comensales) ? req.body.comensales : [];
    if (lista.length !== reserva.personas) return res.status(400).json({ error: "comensales" });
    for (const c of lista) {
      if (!c?.infantil) for (const t of TIEMPOS) if (!MENU_ES[t][c?.[t]]) return res.status(400).json({ error: "plato", tiempo: t });
      if (!limpiar(c.nombre, 80)) return res.status(400).json({ error: "nombre" });
    }

    const cuando = ahoraBogota();
    const filas = lista.map((c, i) => [
      codigo,
      reserva.nombre,
      i + 1,
      limpiar(c.nombre, 80),
      ...TIEMPOS.map((t) => (c.infantil ? INFANTIL : MENU_ES[t][c[t]])),
      limpiar(c.alergias, 200),
      cuando,
    ]);
    const comentarios = limpiar(req.body.comentarios, 500);
    const lang = req.body.lang === "en" ? "en" : "es";

    await sheets(`/values:batchUpdate`, {
      method: "POST",
      body: JSON.stringify({
        valueInputOption: "RAW",
        data: [
          { range: filaElecciones(reserva), values: filas },
          { range: `Reservas!J${reserva.fila}:L${reserva.fila}`, values: [["Sí", cuando, comentarios]] },
        ],
      }),
    });
    await sheets(`/values/${rango("Historial!A:E")}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`, {
      method: "POST",
      body: JSON.stringify({ values: [[cuando, codigo, reserva.nombre, lang, JSON.stringify({ comentarios, filas: filas.map((f) => f.slice(3, 9)) })]] }),
    });

    return res.status(200).json({ ok: true, actualizado: cuando });
  } catch (e) {
    console.error("nl-menu", e);
    return res.status(500).json({ error: "servidor" });
  }
}
