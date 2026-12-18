// Página de carnes: /carnes (es) y /en/steakhouse (en). Los precios salen de la carta (carta-sabine.json): no se escriben aquí.
import { cartaPara, type ItemCarta } from "@/lib/carta";
import type { Lang } from "@/contexts/LanguageContext";

export const RUTA_CARNES: Record<Lang, string> = { es: "/carnes", en: "/en/steakhouse" };

/** Nombre del plato en la carta en español. Si cambia en la carta, la compilación falla y avisa. */
const plato = (nombre: string): ItemCarta => {
  const item = cartaPara("es").cartas.flatMap((p) => p.secciones).flatMap((s) => s.items).find((i) => i.nombre === nombre);
  if (!item || (item.precio == null && !item.precios?.length)) throw new Error(`Página de carnes: "${nombre}" no está en la carta o no tiene precio`);
  return item;
};

export interface PlatoCarnes {
  item: ItemCarta;
  nombre: Record<Lang, string>;
  desc: Record<Lang, string>;
}

export const CORTES: PlatoCarnes[] = [
  {
    item: plato("Rib eye 400 g"),
    nombre: { es: "Rib eye · 400 g", en: "Rib eye · 400 g (14 oz)" },
    desc: {
      es: "Angus certificado, a la parrilla o al sartén con mantequilla avellanada, ajo rostizado y tomillo.",
      en: "Certified Angus, grilled or pan-seared with brown butter, roasted garlic and thyme.",
    },
  },
  {
    item: plato("NY steak 350 gr"),
    nombre: { es: "NY steak · 350 g", en: "NY strip · 350 g (12 oz)" },
    desc: {
      es: "Angus certificado, a la parrilla o al sartén. Con ensalada verde o habichuelas en mantequilla.",
      en: "Certified Angus, grilled or pan-seared. With green salad or buttered green beans.",
    },
  },
  {
    item: plato("Picanha 300 gr"),
    nombre: { es: "Picanha · 300 g", en: "Picanha · 300 g (10.5 oz)" },
    desc: {
      es: "Angus certificado, terminada al sartén con mantequilla avellanada, ajo rostizado y tomillo.",
      en: "Certified Angus, pan-seared and finished with brown butter, roasted garlic and thyme.",
    },
  },
  {
    item: plato("Steak frites 300 gr"),
    nombre: { es: "Steak frites · 300 g", en: "Steak frites · 300 g (10.5 oz)" },
    desc: {
      es: "Colita de cuadril Angus con papas a la francesa y alioli de rábano picante.",
      en: "Certified Angus tri-tip with French fries and horseradish aioli.",
    },
  },
  {
    item: plato("Lomo 300 gr"),
    nombre: { es: "Lomo · 300 g", en: "Tenderloin · 300 g (10.5 oz)" },
    desc: {
      es: "Angus certificado, terminado al sartén. Con ensalada verde o habichuelas en mantequilla.",
      en: "Certified Angus, pan-seared. With green salad or buttered green beans.",
    },
  },
];

export const AHUMADOS: PlatoCarnes[] = [
  {
    item: plato("Costilla de res Angus americana 600 gr"),
    nombre: { es: "Costilla de res Angus · 600 g", en: "Angus beef ribs · 600 g (21 oz)" },
    desc: { es: "8 horas de ahumado con leña y glaseado NY mumbo.", en: "Smoked over firewood for 8 hours, with a NY mumbo glaze." },
  },
  {
    item: plato("Brisket platter"),
    nombre: { es: "Brisket platter", en: "Brisket platter" },
    desc: {
      es: "Pecho de res Angus, 10 horas de ahumado. Con coleslaw, maíz cremoso, papas a la francesa y brioche.",
      en: "Certified Angus brisket smoked for 10 hours. With coleslaw, creamed corn, fries and brioche.",
    },
  },
  {
    item: plato("Costilla baby back 500 gr"),
    nombre: { es: "Costillas baby back · 500 g", en: "Baby back ribs · 500 g (17.5 oz)" },
    desc: { es: "5 horas de ahumado, BBQ de la casa y coleslaw.", en: "Smoked for 5 hours, with house BBQ and coleslaw." },
  },
  {
    item: plato("Costilla St. Luis"),
    nombre: { es: "Costillas St. Louis", en: "St. Louis ribs" },
    desc: { es: "5 horas de ahumado, BBQ de la casa y coleslaw.", en: "Smoked for 5 hours, with house BBQ and coleslaw." },
  },
];

const precioMin = (p: PlatoCarnes) => p.item.precio ?? Math.min(...p.item.precios!.map((v) => v.precio));
const precioMax = (p: PlatoCarnes) => p.item.precio ?? Math.max(...p.item.precios!.map((v) => v.precio));
export const RANGO = {
  cortes: [Math.min(...CORTES.map(precioMin)), Math.max(...CORTES.map(precioMax))],
  ahumados: [Math.min(...AHUMADOS.map(precioMin)), Math.max(...AHUMADOS.map(precioMax))],
} as const;

// Ficha de Google de Sabine, 18-dic-2026. Actualizar a mano si cambia mucho.
export const GOOGLE = { nota: { es: "4,5", en: "4.5" }, total: 339 };

// Fragmentos textuales de reseñas reales de 5 estrellas de la ficha de Google (copiadas el 18-dic-2026), en su idioma original.
export const RESENAS: Record<Lang, { nombre: string; fecha: string; texto: string }[]> = {
  es: [
    { nombre: "Nicolas P.", fecha: "Dic 2025", texto: "Recomendado la panceta cevichada, las costillas de res ES UN MUST, Rib Eye y el Brisket." },
    { nombre: "Alejandra A.", fecha: "Jul 2025", texto: "Puedo decir que es de lo mejores restaurantes para disfrutar una muy buena carne. Totalmente recomendado." },
    { nombre: "Francy S.", fecha: "Mar 2026", texto: "El chef nos recomendó el brisket y de verdad no nos equivoca!" },
  ],
  en: [
    { nombre: "Hannah O.", fecha: "Jun 2025", texto: "We ordered the tacos for appetizers, half chicken & the steak frites for our entrees… Everything was delicious and cooked perfectly." },
    { nombre: "Karen R.", fecha: "Jul 2024", texto: "First I had the bbq ribs and they were so tasty and smoky, I had wine as well, and the ambiance was great." },
    { nombre: "Piotr D.", fecha: "Mar 2026", texto: "Great short ribs, professional service." },
  ],
};
