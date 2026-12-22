// Platos con foto real de Sabine: los usa el carrusel del inicio y las páginas de ocasión.
import type { Lang } from "@/contexts/LanguageContext";
import type { CartaKey } from "@/data/menuCartas";

// `chica` = versión de 600 px si existe.
export type Plato = {
  carta: CartaKey;
  src: string;
  chica?: string;
  nombre: Record<Lang, string>;
  alt: Record<Lang, string>;
};

export const PLATOS: Plato[] = [
  {
    carta: "carnes",
    src: "/carnes/ny-steak-sabine-cartagena.webp",
    chica: "/carnes/ny-steak-sabine-cartagena-600.webp",
    nombre: { es: "NY steak a la parrilla", en: "Grilled NY strip" },
    alt: {
      es: "NY steak a la parrilla con ensalada verde y ajo rostizado en Sabine",
      en: "Grilled NY strip with green salad and roasted garlic at Sabine",
    },
  },
  {
    carta: "mariscos",
    src: "/mariscos/langostinos-a-la-parrilla-sabine-cartagena.webp",
    chica: "/mariscos/langostinos-a-la-parrilla-sabine-cartagena-600.webp",
    nombre: { es: "Langostinos a la parrilla", en: "Grilled jumbo prawns" },
    alt: {
      es: "Langostinos jumbo a la parrilla sobre las brasas en Sabine, Cartagena",
      en: "Jumbo prawns on the grill at Sabine, Cartagena",
    },
  },
  {
    carta: "hamburguesas",
    src: "/hamburguesas/hamburguesa-angus-sabine-cartagena.webp",
    chica: "/hamburguesas/hamburguesa-angus-sabine-cartagena-600.webp",
    nombre: { es: "Cheeseburger Angus", en: "Angus cheeseburger" },
    alt: {
      es: "Hamburguesa Angus con queso cheddar en Sabine, Cartagena",
      en: "Angus cheeseburger at Sabine, Cartagena",
    },
  },
  {
    carta: "carnes",
    src: "/carnes/costillas-ahumadas-sabine-cartagena.webp",
    chica: "/carnes/costillas-ahumadas-sabine-cartagena-600.webp",
    nombre: { es: "Costillas ahumadas", en: "Smoked ribs" },
    alt: {
      es: "Costillas ahumadas con BBQ de la casa en Sabine",
      en: "Smoked ribs with house BBQ sauce at Sabine",
    },
  },
  {
    carta: "mariscos",
    src: "/mariscos/fettuccine-de-langostinos-sabine.webp",
    chica: "/mariscos/fettuccine-de-langostinos-sabine-600.webp",
    nombre: { es: "Fettuccine de langostinos", en: "Prawn fettuccine" },
    alt: {
      es: "Fettuccine cremoso de langostinos en Sabine",
      en: "Creamy prawn fettuccine at Sabine",
    },
  },
  {
    carta: "carnes",
    src: "/carnes/picanha-angus-sabine-cartagena.webp",
    chica: "/carnes/picanha-angus-sabine-cartagena-600.webp",
    nombre: { es: "Picanha Angus", en: "Angus picanha" },
    alt: {
      es: "Picanha Angus en tajadas con ensalada verde en Sabine",
      en: "Sliced Angus picanha with green salad at Sabine",
    },
  },
  {
    carta: "mariscos",
    src: "/mariscos/salmon-al-sarten-sabine-cartagena.webp",
    chica: "/mariscos/salmon-al-sarten-sabine-cartagena-600.webp",
    nombre: { es: "Salmón al sartén", en: "Pan-seared salmon" },
    alt: {
      es: "Filete de salmón al sartén con espinaca en Sabine",
      en: "Pan-seared salmon fillet with spinach at Sabine",
    },
  },
  {
    carta: "hamburguesas",
    src: "/hamburguesas/sandwich-de-carne-ahumada-sabine.webp",
    chica: "/hamburguesas/sandwich-de-carne-ahumada-sabine-600.webp",
    nombre: { es: "Sándwich de carne ahumada", en: "Smoked meat sandwich" },
    alt: {
      es: "Sándwich de carne ahumada con repollo en Sabine",
      en: "Smoked meat sandwich with slaw at Sabine",
    },
  },
  {
    carta: "mariscos",
    src: "/mariscos/tartar-de-atun-sabine.webp",
    chica: "/mariscos/tartar-de-atun-sabine-600.webp",
    nombre: { es: "Tartar de atún", en: "Tuna tartare" },
    alt: {
      es: "Tartar de atún con tostadas en Sabine",
      en: "Tuna tartare with toast at Sabine",
    },
  },
  {
    carta: "brunch",
    src: "/brunch-buffet-sabine-800.webp",
    nombre: { es: "Brunch del sábado", en: "Saturday brunch" },
    alt: {
      es: "Buffet del brunch de Sabine con pizzas de masa madre, mini hamburguesas, pan y postres",
      en: "Sabine brunch buffet with sourdough pizzas, sliders, bread and desserts",
    },
  },
];

/** Platos por nombre en español (falla en la compilación si alguno no existe). */
export const platos = (...nombres: string[]): Plato[] =>
  nombres.map((n) => {
    const p = PLATOS.find((x) => x.nombre.es === n);
    if (!p) throw new Error(`Plato "${n}" no está en src/data/platos.ts`);
    return p;
  });
