// Página de mariscos: /mariscos (es) y /en/seafood (en). 22-dic-2026. Pedido de Daniela (plan 2027: página de Sea Food
// para la pauta) e idea de Andrés (una URL por categoría). Búsquedas en Cartagena: mariscos 480, pescado 480,
// seafood near me 390, restaurante de mariscos en cartagena 170. Sin ceviche en la carta: no se promete (sí está en el brunch).
import { formatoPrecio } from "@/lib/carta";
import { platoCarta, rango, type PaginaCategoriaConfig, type PlatoCategoria } from "@/data/categorias";

export const RUTA_MARISCOS = { es: "/mariscos", en: "/en/seafood" };

const LANGOSTINOS: PlatoCategoria[] = [
  {
    item: platoCarta("Langostinos a la parilla U12 x 5"),
    nombre: { es: "Langostinos a la parrilla · 5 unidades", en: "Grilled jumbo prawns · 5 pieces" },
    desc: {
      es: "Langostinos jumbo a la brasa con miel picante de limón, tostadas de masa madre y alioli de ajo rostizado.",
      en: "Jumbo prawns over the coals with spicy lime honey, sourdough toast and roasted garlic aioli.",
    },
  },
  {
    item: platoCarta("Langostinos al sarten U12 x 5"),
    nombre: { es: "Langostinos al sartén · 5 unidades", en: "Pan-seared jumbo prawns · 5 pieces" },
    desc: {
      es: "Con mantequilla, vino blanco y azafrán. Con tostadas de masa madre y alioli de ajo rostizado.",
      en: "With butter, white wine and saffron. Served with sourdough toast and roasted garlic aioli.",
    },
  },
  {
    item: platoCarta("Fettuccine cremoso de langostinos"),
    nombre: { es: "Fettuccine cremoso de langostinos", en: "Creamy prawn fettuccine" },
    desc: { es: "Ajo, tomillo, mantequilla, ralladura de limón y rábano picante.", en: "Garlic, thyme, butter, lemon zest and horseradish." },
  },
  {
    item: platoCarta("Jumbo shrimp roll"),
    nombre: { es: "Jumbo shrimp roll", en: "Jumbo shrimp roll" },
    desc: {
      es: "Langostinos en mantequilla de ajo y alioli de rábano picante, en pan brioche horneado cada día.",
      en: "Prawns in garlic butter with horseradish aioli, on brioche baked daily.",
    },
  },
  {
    item: platoCarta("Langosta a la parrilla 900 gr", { sinPrecio: true }),
    nombre: { es: "Langosta a la parrilla · 900 g", en: "Grilled lobster · 900 g (2 lb)" },
    desc: {
      es: "Terminada en mantequilla con perejil y limón. De temporada y según disponibilidad.",
      en: "Finished in parsley and lemon butter. Seasonal and subject to availability.",
    },
  },
];

const PESCADOS: PlatoCategoria[] = [
  {
    item: platoCarta("Filete de salmón al sartén"),
    nombre: { es: "Filete de salmón al sartén", en: "Pan-seared salmon fillet" },
    desc: {
      es: "Sobre papas aplastadas en mantequilla de ajo y romero, con espinaca salteada y alioli de limón.",
      en: "Over smashed potatoes in garlic and rosemary butter, with sautéed spinach and lemon aioli.",
    },
  },
  {
    item: platoCarta("Pesca del día"),
    nombre: { es: "Pesca del día", en: "Catch of the day" },
    desc: { es: "En salsa meunière, con alcaparras fritas y brócoli con limón y parmesano.", en: "In meunière sauce, with fried capers and broccoli with lemon and Parmesan." },
  },
  {
    item: platoCarta("Tartar de atún"),
    nombre: { es: "Tartar de atún", en: "Tuna tartare" },
    desc: {
      es: "Atún fresco marinado en aceite de sésamo, salsa inglesa, vinagre de arroz y rábano picante.",
      en: "Fresh tuna marinated in sesame oil, Worcestershire, rice vinegar and horseradish.",
    },
  },
  {
    item: platoCarta("Cóctel de langostinos"),
    nombre: { es: "Cóctel de langostinos", en: "Shrimp cocktail" },
    desc: {
      es: "Langostinos jumbo, salsa de tomate de la casa, alioli de rábano picante, alcaparras fritas y limón.",
      en: "Jumbo prawns, house tomato sauce, horseradish aioli, fried capers and lime.",
    },
  },
  {
    item: platoCarta("Langostinos parrillados"),
    nombre: { es: "Ensalada de langostinos a la parrilla", en: "Grilled prawn salad" },
    desc: {
      es: "Lechugas, langostinos con pesto, aguacate, cebolla encurtida, garbanzos y habas con vinagreta cítrica.",
      en: "Mixed greens, prawns with pesto, avocado, pickled onion, chickpeas and fava beans with citrus vinaigrette.",
    },
  },
];

const todos = [...LANGOSTINOS, ...PESCADOS];
const [min] = rango(todos).map(formatoPrecio);
const [eMin, eMax] = rango(PESCADOS.slice(2)).map(formatoPrecio);
const [fMin, fMax] = rango([...LANGOSTINOS, ...PESCADOS.slice(0, 2)]).map(formatoPrecio);

export const MARISCOS: PaginaCategoriaConfig = {
  key: "mariscos",
  ruta: RUTA_MARISCOS,
  carpeta: "mariscos",
  hero: {
    src: "langostinos-a-la-parrilla-sabine-cartagena",
    alt: { es: "Langostinos jumbo a la parrilla sobre las brasas en Sabine, Cartagena", en: "Jumbo prawns on the grill at Sabine, Cartagena" },
  },
  og: "/mariscos/mariscos-sabine-og.jpg",
  cocina: { es: ["Mariscos", "Pescados", "Americana"], en: ["Seafood", "Fish", "American"] },
  track: { hero: "mariscos_hero_cta", menu: "mariscos_menu_cta" },
  textos: {
    es: {
      title: "Restaurante de mariscos en Cartagena | Sea food en el Centro Histórico · Sabine",
      description: `Restaurante de mariscos y sea food en el Centro Histórico de Cartagena: langostinos a la parrilla, langosta, salmón, pesca del día y tartar de atún. Platos desde ${min}. Reserva en línea.`,
      kicker: "La Serrezuela · Centro Histórico",
      h1: "Restaurante de mariscos en Cartagena",
      lead: "Sea food en el Centro Histórico: langostinos jumbo a la brasa o al sartén, langosta de temporada, salmón y pesca del día. Abierto todos los días desde el mediodía.",
      destacado: `Platos de mar desde ${min}`,
      verPlatos: "Ver platos y precios",
      resenasT: "Lo que dicen de nuestros mariscos",
      faq: [
        ["¿Cuánto cuestan los mariscos en Sabine?", `Las entradas de mar van de ${eMin} a ${eMax} y los platos fuertes de ${fMin} a ${fMax}. La langosta a la parrilla es de temporada y se cobra según el precio del día. La propina es voluntaria.`],
        ["¿Hay langosta todos los días?", "Es de temporada y depende de la disponibilidad. Para confirmarla, escríbenos al WhatsApp 318 353 4907."],
        ["¿Tienen ceviche?", "No está en la carta, pero el brunch de los sábados (10:30 a. m. a 1:30 p. m.) tiene estación de ceviche y sushi."],
        ["¿Dónde queda?", "En el Centro Comercial La Serrezuela, pisos 2 y 3, Carrera 11 #39-21, en el Centro Histórico de Cartagena."],
        ["¿Qué horario tienen?", "Todos los días de 12:00 m. a 11:00 p. m."],
        ["¿Y si alguien de la mesa no come mariscos?", "También hay cortes Angus, costillas ahumadas, hamburguesas, pasta y ensaladas."],
      ],
    },
    en: {
      title: "Seafood restaurant in Cartagena's Old Town | Prawns, lobster & fish · Sabine",
      description: `Seafood in Cartagena's walled city: grilled jumbo prawns, seasonal lobster, salmon, catch of the day and tuna tartare. Dishes from COP ${min}. Book online.`,
      kicker: "La Serrezuela · Walled City",
      h1: "Seafood restaurant in Cartagena's Old Town",
      lead: "Jumbo prawns from the grill or the pan, seasonal lobster, salmon and catch of the day. Open every day from noon.",
      destacado: `Seafood from COP ${min}`,
      verPlatos: "See dishes and prices",
      resenasT: "What guests say about our seafood",
      faq: [
        ["How much is seafood at Sabine?", `Seafood starters run from COP ${eMin} to ${eMax}, and mains from COP ${fMin} to ${fMax}. Grilled lobster is seasonal and charged at market price. Tipping is optional.`],
        ["Is lobster available every day?", "It's seasonal and depends on availability. To check, message us on WhatsApp at +57 318 353 4907."],
        ["Do you serve ceviche?", "It's not on the main menu, but our Saturday brunch (10:30 a.m. to 1:30 p.m.) has a ceviche and sushi station."],
        ["Where are you?", "At La Serrezuela, floors 2 and 3, Carrera 11 #39-21, inside Cartagena's walled city."],
        ["What are your hours?", "Every day from 12:00 p.m. to 11:00 p.m."],
        ["What if someone in my group doesn't eat seafood?", "We also serve Angus steaks, smoked ribs, burgers, pasta and salads."],
      ],
    },
  },
  secciones: [
    {
      id: "langostinos",
      titulo: { es: "Langostinos y langosta", en: "Prawns and lobster" },
      desc: { es: "Langostinos jumbo a la brasa, al sartén, en pasta o en pan brioche.", en: "Jumbo prawns from the grill, the pan, in pasta or on brioche." },
      platos: LANGOSTINOS,
      fotos: [
        { src: "fettuccine-de-langostinos-sabine", alt: { es: "Fettuccine cremoso de langostinos en Sabine", en: "Creamy prawn fettuccine at Sabine" } },
        { src: "jumbo-shrimp-roll-sabine", alt: { es: "Jumbo shrimp roll en pan brioche con mantequilla de ajo", en: "Jumbo shrimp roll on brioche with garlic butter" } },
      ],
    },
    {
      id: "pescados",
      titulo: { es: "Pescados y entradas de mar", en: "Fish and seafood starters" },
      desc: { es: "Salmón, pesca del día y entradas frías para compartir.", en: "Salmon, catch of the day and cold starters to share." },
      platos: PESCADOS,
      fotos: [
        { src: "salmon-al-sarten-sabine-cartagena", alt: { es: "Filete de salmón al sartén con espinaca en Sabine", en: "Pan-seared salmon fillet with spinach at Sabine" } },
        { src: "tartar-de-atun-sabine", alt: { es: "Tartar de atún con tostadas en Sabine", en: "Tuna tartare with toast at Sabine" } },
      ],
    },
  ],
  // Fragmentos textuales de reseñas reales de 5 estrellas de la ficha de Google (API, 22-dic-2026), en su idioma original.
  resenas: {
    es: [
      { nombre: "Bryan P.", fecha: "Ago 2026", texto: "El mesero Antonio me recomendó una langosta al carbón, rica por cierto." },
      { nombre: "Ignacio L.", fecha: "Mar 2025", texto: "La comida muy buena. La estrella de la noche fue el salmón sin dudas." },
      { nombre: "Isaac A.", fecha: "Nov 2022", texto: "La langosta y langostinos estuvieron en su punto." },
    ],
    en: [
      { nombre: "Jorge S.", fecha: "Dec 2025", texto: "Best tuna tartare I've ever tasted. The fish, meats, and drinks... simply exquisite!" },
      { nombre: "Lorella", fecha: "Mar 2023", texto: "The grilled salmon was just divine and the other dishes as well." },
      { nombre: "Alexis M.", fecha: "Feb 2023", texto: "Enjoyed the tuna tartare- nice use of sesame oil." },
    ],
  },
};
