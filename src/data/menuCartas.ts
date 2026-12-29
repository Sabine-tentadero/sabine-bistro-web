// Estructura del menú (22-dic-2026, igual que la web de NIA): "Menú" en el encabezado lleva a la página de entrada (/menu)
// con una tarjeta por carta, y cada carta tiene su propia URL. Para sumar una carta (mariscos, hamburguesas…) basta
// agregarla aquí: aparece en la página de entrada, en el desplegable del encabezado y en las pestañas de cada carta.
import type { Lang } from "@/contexts/LanguageContext";
import { RUTA_MENU } from "@/lib/carta";
import { RUTA_CARNES } from "@/data/carnes";
import { RUTA_MARISCOS } from "@/data/mariscos";
import { RUTA_HAMBURGUESAS } from "@/data/hamburguesas";

export const RUTA_HUB: Record<Lang, string> = { es: "/menu", en: "/en/menu" };
export const RUTA_BRUNCH: Record<Lang, string> = { es: "/brunch", en: "/en/brunch" };

export type CartaKey = "carta" | "carnes" | "mariscos" | "hamburguesas" | "brunch";

export interface CartaMenu {
  key: CartaKey;
  ruta: Record<Lang, string>;
  nombre: Record<Lang, string>;
  desc: Record<Lang, string>;
  foto: string;
  alt: Record<Lang, string>;
}

export const CARTAS: CartaMenu[] = [
  {
    key: "carta",
    ruta: RUTA_MENU,
    nombre: { es: "Carta completa", en: "Full menu" },
    desc: {
      es: "Entradas, principales, mariscos, pides de masa madre, postres, cocteles y vinos, con precios.",
      en: "Starters, mains, seafood, sourdough pides, desserts, cocktails and wines, with prices.",
    },
    foto: "/hero-pagina-menu-sabine.webp",
    alt: {
      es: "Mesa de Sabine vista desde arriba con carpaccio, cortes, costillas ahumadas, pasta y burrata",
      en: "Overhead view of a Sabine table with carpaccio, steaks, smoked ribs, pasta and burrata",
    },
  },
  {
    key: "carnes",
    ruta: RUTA_CARNES,
    nombre: { es: "Steak house", en: "Steakhouse" },
    desc: {
      es: "Restaurante de carnes: cortes Angus a la parrilla y costillas y brisket ahumados con leña.",
      en: "Grilled Angus steaks, plus ribs and brisket smoked over firewood.",
    },
    foto: "/carnes/ny-steak-sabine-cartagena-600.webp",
    alt: {
      es: "NY steak a la parrilla con ensalada verde y ajo rostizado en Sabine",
      en: "Grilled NY strip with green salad and roasted garlic at Sabine",
    },
  },
  {
    key: "mariscos",
    ruta: RUTA_MARISCOS,
    nombre: { es: "Mariscos", en: "Seafood" },
    desc: {
      es: "Sea food: langostinos, pulpo, mejillones, langosta de temporada y pesca del día.",
      en: "Prawns, octopus, mussels, seasonal lobster and catch of the day.",
    },
    foto: "/mariscos/langostinos-a-la-parrilla-sabine-cartagena-600.webp",
    alt: {
      es: "Langostinos jumbo a la parrilla en Sabine",
      en: "Grilled jumbo prawns at Sabine",
    },
  },
  {
    key: "hamburguesas",
    ruta: RUTA_HAMBURGUESAS,
    nombre: { es: "Hamburguesas", en: "Burgers" },
    desc: {
      es: "Hamburguesas de carne Angus y sándwiches de picanha y costilla ahumada.",
      en: "Angus beef burgers, plus picanha and smoked rib sandwiches.",
    },
    foto: "/hamburguesas/hamburguesa-angus-sabine-cartagena-600.webp",
    alt: {
      es: "Hamburguesa Angus con queso cheddar en Sabine",
      en: "Angus cheeseburger at Sabine",
    },
  },
  {
    key: "brunch",
    ruta: RUTA_BRUNCH,
    nombre: { es: "Brunch", en: "Brunch" },
    desc: {
      es: "Brunch all you can eat los sábados de 10:30 a. m. a 1:30 p. m.",
      en: "All-you-can-eat brunch on Saturdays, 10:30 a.m. to 1:30 p.m.",
    },
    foto: "/brunch-buffet-sabine-800.webp",
    alt: {
      es: "Buffet del brunch de Sabine con pizzas de masa madre, mini hamburguesas, pan y postres",
      en: "Sabine brunch buffet with sourdough pizzas, mini burgers, bread and desserts",
    },
  },
];
