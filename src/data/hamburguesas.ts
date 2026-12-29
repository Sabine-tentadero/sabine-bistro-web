// Página de hamburguesas: /hamburguesas (es) y /en/burgers (en). 22-dic-2026, idea de Andrés (una URL por categoría).
// Búsquedas en Cartagena: hamburguesas 1.600, hamburguesas cerca de mí 1.000, hamburguesas cartagena 880.
// En el mapa manda Home Burgers La Serrezuela (mismo centro comercial).
import { formatoPrecio } from "@/lib/carta";
import { platoCarta, rango, type PaginaCategoriaConfig, type PlatoCategoria } from "@/data/categorias";

export const RUTA_HAMBURGUESAS = { es: "/hamburguesas", en: "/en/burgers" };

const HAMBURGUESAS: PlatoCategoria[] = [
  {
    item: platoCarta("Cheeseburger"),
    nombre: { es: "Cheeseburger", en: "Cheeseburger" },
    desc: { es: "Carne Angus, queso cheddar, tocineta crocante y pepinillos.", en: "Angus beef, cheddar, crispy bacon and pickles." },
  },
  {
    item: platoCarta("Blue cheeseburger"),
    nombre: { es: "Blue cheeseburger", en: "Blue cheeseburger" },
    desc: { es: "Carne Angus con queso azul, pesto y alioli.", en: "Angus beef with blue cheese, pesto and aioli." },
  },
  {
    item: platoCarta("Mojo burger"),
    nombre: { es: "Mojo burger", en: "Mojo burger" },
    desc: {
      es: "Carne Angus con aguacate, queso y salsa mojo estilo cubano.",
      en: "Angus beef with avocado, cheese and Cuban-style mojo sauce.",
    },
  },
  {
    item: platoCarta("Veggie burger"),
    nombre: { es: "Veggie burger", en: "Veggie burger" },
    desc: {
      es: "Hamburguesa vegetal de garbanzo y setas, con pesto y queso feta.",
      en: "Chickpea and mushroom patty with pesto and feta.",
    },
  },
];

const SANDWICHES: PlatoCategoria[] = [
  {
    item: platoCarta("Sándwich de picanha"),
    nombre: { es: "Sándwich de picanha", en: "Picanha sandwich" },
    desc: {
      es: "Picanha Angus en focaccia, con mozzarella, gouda ahumado, cebolla braseada, alioli de ajo rostizado y chimichurri.",
      en: "Angus picanha on focaccia, with mozzarella, smoked Gouda, braised onion, roasted garlic aioli and chimichurri.",
    },
  },
  {
    item: platoCarta("Sándwich de costilla"),
    nombre: { es: "Sándwich de costilla ahumada", en: "Smoked rib sandwich" },
    desc: {
      es: "Costilla St. Louis ahumada y deshuesada en baguette, con BBQ, repollo braseado y alioli de chimichurri.",
      en: "Smoked boneless St. Louis ribs on baguette, with BBQ sauce, braised cabbage and chimichurri aioli.",
    },
  },
  {
    item: platoCarta("French dip au jus"),
    nombre: { es: "French dip au jus", en: "French dip au jus" },
    desc: {
      es: "Roast beef de colita de cuadril Angus en baguette de la casa, alioli de rábano picante y su jugo para mojar.",
      en: "Angus tri-tip roast beef on our house baguette, horseradish aioli and jus for dipping.",
    },
  },
  {
    item: platoCarta("Sándwich de pollo apanado"),
    nombre: { es: "Sándwich de pollo apanado", en: "Crispy chicken sandwich" },
    desc: {
      es: "Pollo crocante en buttermilk, alioli de sriracha y limón, puerro crocante, pesto cremoso y rúgula.",
      en: "Buttermilk crispy chicken, sriracha-lime aioli, crispy leek, creamy pesto and arugula.",
    },
  },
];

const [min] = rango(HAMBURGUESAS).map(formatoPrecio);
const variantes = HAMBURGUESAS.map((p) => p.item.es.precios!);
const sinPapas = variantes.map((v) => v[0].precio);
const conPapas = variantes.map((v) => v[1].precio);
const r = (xs: number[]) => [formatoPrecio(Math.min(...xs)), formatoPrecio(Math.max(...xs))];
const [sMin, sMax] = r(sinPapas);
const [cMin, cMax] = r(conPapas);

export const HAMBURGUESAS_PAGINA: PaginaCategoriaConfig = {
  key: "hamburguesas",
  ruta: RUTA_HAMBURGUESAS,
  carpeta: "hamburguesas",
  hero: {
    src: "hamburguesa-angus-sabine-cartagena",
    alt: { es: "Hamburguesa Angus con queso cheddar en Sabine, Cartagena", en: "Angus cheeseburger at Sabine, Cartagena" },
  },
  og: "/hamburguesas/hamburguesas-sabine-og.jpg",
  cocina: { es: ["Hamburguesas", "Americana"], en: ["Burgers", "American"] },
  track: { hero: "hamburguesas_hero_cta", menu: "hamburguesas_menu_cta" },
  textos: {
    es: {
      title: "Hamburguesas en Cartagena | 100 % Angus en el Centro Histórico · Sabine",
      description: `Hamburguesas 100 % Angus en el Centro Histórico de Cartagena: cheeseburger, blue cheese, mojo y veggie burger, más sándwiches de picanha y costilla ahumada. Desde ${min}. Reserva en línea.`,
      kicker: "La Serrezuela · Centro Histórico",
      h1: "Hamburguesas en Cartagena",
      lead: "Carne Angus, solas o con papas, y sándwiches de picanha y costilla ahumada. Abierto todos los días desde el mediodía.",
      destacado: `Hamburguesas desde ${min}`,
      verPlatos: "Ver hamburguesas y precios",
      resenasT: "Lo que dicen de nuestras hamburguesas",
      faq: [
        ["¿Cuánto cuesta una hamburguesa en Sabine?", `Entre ${sMin} y ${sMax} sola, y entre ${cMin} y ${cMax} con papas. La propina es voluntaria.`],
        ["¿De qué son las hamburguesas?", "Las de res son de carne Angus. La veggie burger es de garbanzo y setas."],
        ["¿Hay opción vegetariana?", "Sí: la veggie burger, con pesto y queso feta."],
        ["¿Dónde queda?", "En el Centro Comercial La Serrezuela, pisos 2 y 3, Carrera 11 #39-21, en el Centro Histórico de Cartagena."],
        ["¿Qué horario tienen?", "Todos los días de 12:00 m. a 11:00 p. m."],
        ["¿Hay que reservar?", "Te lo recomendamos, sobre todo de jueves a sábado. Reservas en línea en segundos."],
      ],
    },
    en: {
      title: "Burgers in Cartagena's Old Town | 100% Angus · Sabine",
      description: `100% Angus burgers in Cartagena's walled city: cheeseburger, blue cheese, mojo and veggie burger, plus picanha and smoked rib sandwiches. From COP ${min}. Book online.`,
      kicker: "La Serrezuela · Walled City",
      h1: "Burgers in Cartagena's Old Town",
      lead: "Angus beef patties, with or without fries, plus picanha and smoked rib sandwiches. Open every day from noon.",
      destacado: `Burgers from COP ${min}`,
      verPlatos: "See burgers and prices",
      resenasT: "What guests say about our burgers",
      faq: [
        ["How much is a burger at Sabine?", `From COP ${sMin} to ${sMax} on its own, and from COP ${cMin} to ${cMax} with fries. Tipping is optional.`],
        ["What are the burgers made of?", "Beef burgers are made with Angus beef. The veggie burger is made with chickpeas and mushrooms."],
        ["Do you have a vegetarian option?", "Yes: the veggie burger, with pesto and feta."],
        ["Where are you?", "At La Serrezuela, floors 2 and 3, Carrera 11 #39-21, inside Cartagena's walled city."],
        ["What are your hours?", "Every day from 12:00 p.m. to 11:00 p.m."],
        ["Do I need a reservation?", "We recommend one, especially Thursday to Saturday. You can book online in seconds."],
      ],
    },
  },
  secciones: [
    {
      id: "hamburguesas",
      titulo: { es: "Hamburguesas 100 % Angus", en: "100% Angus burgers" },
      desc: { es: "Pídelas solas o con papas.", en: "Order them on their own or with fries." },
      platos: HAMBURGUESAS,
      // Sin foto: la de la hamburguesa ya está en la portada y es la única que hay.
      fotos: [],
    },
    {
      id: "sandwiches",
      titulo: { es: "Sándwiches", en: "Sandwiches" },
      desc: { es: "Picanha, costilla ahumada, roast beef y pollo crocante.", en: "Picanha, smoked ribs, roast beef and crispy chicken." },
      platos: SANDWICHES,
      fotos: [{ src: "sandwich-de-carne-ahumada-sabine", alt: { es: "Sándwich de carne ahumada con repollo en Sabine", en: "Smoked meat sandwich with slaw at Sabine" } }],
    },
  ],
  // Fragmentos textuales de reseñas reales de 5 estrellas de la ficha de Google (API, 22-dic-2026), en su idioma original.
  resenas: {
    es: [
      { nombre: "Katherine C.", fecha: "Dic 2024", texto: "De fuerte pedí una Blue Cheeseburguer, la carne estaba espectacular, el pan súper fresco, la salsa de queso azul me encantó." },
      { nombre: "James M.", fecha: "Jul 2026", texto: "Dont be scared to order any burger…as it was incredible." },
      { nombre: "Amanda S.", fecha: "Ene 2024", texto: "We split the veggie burger and the eggplant chips, and both were absolutely fantastic." },
    ],
    en: [
      { nombre: "James M.", fecha: "Jul 2026", texto: "Dont be scared to order any burger…as it was incredible." },
      { nombre: "Amanda S.", fecha: "Jan 2024", texto: "We split the veggie burger and the eggplant chips, and both were absolutely fantastic." },
      { nombre: "Ethan H.", fecha: "Oct 2023", texto: "Best burger and appetizers" },
    ],
  },
};
