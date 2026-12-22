// Estructura del menú (22-dic-2026, igual que la web de NIA): "Menú" en el encabezado lleva a la página de entrada (/menu)
// con una tarjeta por carta, y cada carta tiene su propia URL. Para sumar una carta (mariscos, hamburguesas…) basta
// agregarla aquí: aparece en la página de entrada, en el desplegable del encabezado y en las pestañas de cada carta.
import type { Lang } from "@/contexts/LanguageContext";
import { RUTA_MENU } from "@/lib/carta";
import { RUTA_CARNES } from "@/data/carnes";

export const RUTA_HUB: Record<Lang, string> = { es: "/menu", en: "/en/menu" };
export const RUTA_BRUNCH: Record<Lang, string> = { es: "/brunch", en: "/en/brunch" };

export type CartaKey = "carta" | "carnes" | "brunch";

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
      es: "Entradas, ensaladas, pides de masa madre, hamburguesas, principales y postres, con precios.",
      en: "Starters, salads, sourdough pides, burgers, mains and desserts, with prices.",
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
