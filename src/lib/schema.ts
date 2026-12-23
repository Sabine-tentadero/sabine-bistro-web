// Datos estructurados (schema.org) de todo el sitio. Única fuente de los datos del restaurante para Google.
// Todas las páginas hablan del MISMO negocio (@id /#restaurant): antes cada una declaraba un restaurante distinto, con otra
// URL, otra cocina y, en brunch, un horario que lo daba por abierto solo los sábados.
// Sin aggregateRating: Google no admite estrellas de un negocio sobre sí mismo ni reseñas copiadas de otra plataforma.
import { ofertas, RUTA_MENU, type ItemCarta } from "@/lib/carta";
import type { Lang } from "@/contexts/LanguageContext";

export const SITE = "https://sabinebistro.com";
const ID_NEGOCIO = `${SITE}/#restaurant`;
const ID_SITIO = `${SITE}/#website`;
export const RESERVAS = "https://sabine.precompro.com/";

type Nodo = Record<string, unknown>;

/** Nombre, dirección, teléfono y coordenadas iguales a los de la ficha de Google (leída por API el 23-dic-2026). */
const negocio = (lang: Lang, menuPagina?: string): Nodo => ({
  "@type": "Restaurant",
  "@id": ID_NEGOCIO,
  name: "Sabine Bistró & Lounge",
  alternateName: ["Sabine", "Sabine Bistro & Lounge"],
  url: `${SITE}/`,
  description:
    lang === "es"
      ? "Steak house y bistró americano en La Serrezuela, Centro Histórico de Cartagena: cortes Angus, ahumados con leña, mariscos, coctelería de autor, jazz y DJ."
      : "Steakhouse and American bistro at La Serrezuela, in Cartagena's walled city: Angus steaks, wood-smoked ribs, seafood, signature cocktails, jazz and DJ nights.",
  logo: `${SITE}/apple-touch-icon.png`,
  image: [`${SITE}/carnes/carnes-sabine-og.jpg`, `${SITE}/ocasiones/cena-romantica-og.jpg`],
  servesCuisine:
    lang === "es"
      ? ["Steak house", "Carnes", "Mariscos", "Ahumados", "Hamburguesas", "Americana"]
      : ["Steakhouse", "Seafood", "Barbecue", "Burgers", "American"],
  priceRange: "$$$",
  currenciesAccepted: "COP",
  telephone: "+573183534907",
  acceptsReservations: RESERVAS,
  potentialAction: { "@type": "ReserveAction", target: RESERVAS },
  hasMenu: [SITE + RUTA_MENU[lang], ...(menuPagina ? [{ "@id": menuPagina }] : [])],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Carrera 11 #39-21, C.C. La Serrezuela, Pisos 2 y 3",
    addressLocality: "Cartagena de Indias",
    addressRegion: "Bolívar",
    postalCode: "130001",
    addressCountry: "CO",
  },
  geo: { "@type": "GeoCoordinates", latitude: 10.428015, longitude: -75.5456682 },
  hasMap: "https://maps.google.com/maps?cid=5405843371027118887",
  containedInPlace: { "@type": "ShoppingCenter", name: "Centro Comercial La Serrezuela" },
  // Igual al horario que muestra la web.
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "12:00",
      closes: "23:00",
    },
  ],
  sameAs: [
    "https://www.instagram.com/sabinebistro/",
    "https://www.facebook.com/sabinebistro/",
    "https://www.youtube.com/@SabineBistro",
  ],
});

export interface SeccionMenu {
  nombre: string;
  platos: { nombre: string; desc?: string | null; item: Pick<ItemCarta, "precio" | "precios"> }[];
}

interface Pagina {
  lang: Lang;
  /** URL canónica completa. */
  url: string;
  title: string;
  description: string;
  image?: string;
  tipo?: "WebPage" | "CollectionPage" | "ContactPage";
  /** Migas sin contar el inicio, que se agrega solo: [nombre, URL completa]. */
  migas?: [string, string][];
  /** Solo preguntas que se ven en la página. */
  faq?: readonly (readonly string[])[];
  menu?: { nombre: string; descripcion?: string; secciones: SeccionMenu[] };
  /** Tema de la página, además del restaurante. */
  tema?: Nodo;
  /** Páginas que lista (página de entrada al menú): [nombre, URL completa]. */
  lista?: [string, string][];
}

const elementos = (xs: [string, string][], clave: "item" | "url") =>
  xs.map(([name, u], i) => ({ "@type": "ListItem", position: i + 1, name, [clave]: u }));

export function grafo(p: Pagina): Nodo {
  const idMenu = `${p.url}#menu`;
  const idMigas = `${p.url}#breadcrumb`;
  const inicio: [string, string] = p.lang === "es" ? ["Inicio", `${SITE}/`] : ["Home", `${SITE}/en/`];
  const nodos: Nodo[] = [
    negocio(p.lang, p.menu && idMenu),
    {
      "@type": "WebSite",
      "@id": ID_SITIO,
      url: `${SITE}/`,
      name: "Sabine Bistró & Lounge",
      inLanguage: ["es", "en"],
      publisher: { "@id": ID_NEGOCIO },
    },
    {
      "@type": p.tipo ?? "WebPage",
      "@id": `${p.url}#webpage`,
      url: p.url,
      name: p.title,
      description: p.description,
      inLanguage: p.lang,
      isPartOf: { "@id": ID_SITIO },
      about: p.tema ? [{ "@id": ID_NEGOCIO }, p.tema] : { "@id": ID_NEGOCIO },
      ...(p.image ? { primaryImageOfPage: { "@type": "ImageObject", url: p.image } } : {}),
      ...(p.migas ? { breadcrumb: { "@id": idMigas } } : {}),
      ...(p.menu ? { mainEntity: { "@id": idMenu } } : {}),
      ...(p.lista ? { mainEntity: { "@type": "ItemList", itemListElement: elementos(p.lista, "url") } } : {}),
    },
  ];
  if (p.migas) nodos.push({ "@type": "BreadcrumbList", "@id": idMigas, itemListElement: elementos([inicio, ...p.migas], "item") });
  if (p.menu)
    nodos.push({
      "@type": "Menu",
      "@id": idMenu,
      name: p.menu.nombre,
      ...(p.menu.descripcion ? { description: p.menu.descripcion } : {}),
      url: p.url,
      inLanguage: p.lang,
      hasMenuSection: p.menu.secciones.map((s) => ({
        "@type": "MenuSection",
        name: s.nombre,
        hasMenuItem: s.platos.map((x) => ({
          "@type": "MenuItem",
          name: x.nombre,
          ...(x.desc ? { description: x.desc } : {}),
          ...ofertas(x.item as ItemCarta),
        })),
      })),
    });
  if (p.faq)
    nodos.push({
      "@type": "FAQPage",
      "@id": `${p.url}#faq`,
      mainEntity: p.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    });
  return { "@context": "https://schema.org", "@graph": nodos };
}
