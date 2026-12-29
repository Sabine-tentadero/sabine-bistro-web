// Página de mariscos: /mariscos (es) y /en/seafood (en). 22-dic-2026. Pedido de Daniela (plan 2027: página de Sea Food
// para la pauta) e idea de Andrés (una URL por categoría). Búsquedas en Cartagena: mariscos 480, pescado 480,
// seafood near me 390, restaurante de mariscos en cartagena 170. Sin ceviche en la carta: no se promete (sí está en el brunch).
import { formatoPrecio } from "@/lib/carta";
import { platoCarta, rango, type PaginaCategoriaConfig, type PlatoCategoria } from "@/data/categorias";

export const RUTA_MARISCOS = { es: "/mariscos", en: "/en/seafood" };

const LANGOSTINOS: PlatoCategoria[] = [
  {
    item: platoCarta("Langostinos al sartén o a la brasa"),
    nombre: { es: "Langostinos al sartén o a la brasa", en: "Prawns, pan-seared or grilled" },
    desc: {
      es: "Al sartén con mantequilla, vino blanco y azafrán, o a la brasa con miel picante de oliva. Con tostadas de masa madre y alioli de ajo.",
      en: "Pan-seared in butter, white wine and saffron, or grilled with spicy olive honey. Served with sourdough toast and garlic aioli.",
    },
  },
  {
    item: platoCarta("Langostinos a la parrilla"),
    nombre: { es: "Langostinos a la parrilla", en: "Grilled prawns" },
    desc: {
      es: "Con ajo, tomillo, mantequilla, ralladura de limón y rábano picante.",
      en: "With garlic, thyme, butter, lemon zest and horseradish.",
    },
  },
  {
    item: platoCarta("Pulpo a la parrilla"),
    nombre: { es: "Pulpo a la parrilla", en: "Grilled octopus" },
    desc: {
      es: "Con papas confitadas, alioli y chalaca fresca.",
      en: "With confit potatoes, aioli and fresh chalaca.",
    },
  },
  {
    item: platoCarta("Mejillones"),
    nombre: { es: "Mejillones al estilo belga", en: "Belgian-style mussels" },
    desc: {
      es: "Con papas fritas.",
      en: "With French fries.",
    },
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
    item: platoCarta("Langosta a la parrilla (900 g)", { sinPrecio: true }),
    nombre: { es: "Langosta a la parrilla · 900 g", en: "Grilled lobster · 900 g (2 lb)" },
    desc: {
      es: "Terminada en mantequilla con perejil y limón. De temporada y según disponibilidad.",
      en: "Finished in parsley and lemon butter. Seasonal and subject to availability.",
    },
  },
];

const PESCADOS: PlatoCategoria[] = [
  {
    item: platoCarta("Pesca entera"),
    nombre: { es: "Pesca entera", en: "Whole fish" },
    desc: {
      es: "Pesca del día con salsa de alcaparras, mezcla de hierbas e hinojo fresco.",
      en: "Catch of the day with caper sauce, mixed herbs and fresh fennel.",
    },
  },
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
    desc: {
      es: "Filete de corvina en salsa meunière, con alcaparras fritas y brócoli con limón y parmesano.",
      en: "Corvina fillet in meunière sauce, with fried capers and broccoli with lemon and Parmesan.",
    },
  },
  {
    item: platoCarta("Filete de pescado"),
    nombre: { es: "Filete de pescado", en: "Fish fillet" },
    desc: {
      es: "Corvina al sartén con salsa bearnesa y puré de papa.",
      en: "Pan-seared corvina with béarnaise sauce and mashed potatoes.",
    },
  },
];

const ENTRADAS: PlatoCategoria[] = [
  {
    item: platoCarta("Crudo de pargo"),
    nombre: { es: "Crudo de pargo", en: "Snapper crudo" },
    desc: {
      es: "Pesca fresca, aguacate, naranja criolla y quinua crocante.",
      en: "Fresh fish, avocado, criolla orange and crispy quinoa.",
    },
  },
  {
    item: platoCarta("Tartar de atún"),
    nombre: { es: "Tartar de atún", en: "Tuna tartare" },
    desc: {
      es: "Atún fresco marinado en aceite de sésamo, salsa inglesa y vinagre de arroz.",
      en: "Fresh tuna marinated in sesame oil, Worcestershire and rice vinegar.",
    },
  },
  {
    item: platoCarta("Cóctel de langostinos"),
    nombre: { es: "Cóctel de langostinos", en: "Shrimp cocktail" },
    desc: {
      es: "Tipo americano, con salsa fresca de tomate, limón y alcaparras fritas.",
      en: "American-style, with fresh tomato sauce, lemon and fried capers.",
    },
  },
  {
    item: platoCarta("Ensalada de langostinos"),
    nombre: { es: "Ensalada de langostinos a la parrilla", en: "Grilled prawn salad" },
    desc: {
      es: "Langostinos a la parrilla con lechugas frescas, aguacate, tomate y vinagreta cítrica.",
      en: "Grilled prawns with fresh lettuce, avocado, tomato and citrus vinaigrette.",
    },
  },
];

const [min] = rango([...LANGOSTINOS, ...PESCADOS, ...ENTRADAS]).map(formatoPrecio);
const [eMin, eMax] = rango(ENTRADAS).map(formatoPrecio);
const [fMin, fMax] = rango([...LANGOSTINOS, ...PESCADOS]).map(formatoPrecio);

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
      description: `Restaurante de mariscos y sea food en el Centro Histórico de Cartagena: langostinos, pulpo, mejillones, langosta, salmón y pesca del día. Platos desde ${min}. Reserva en línea.`,
      kicker: "La Serrezuela · Centro Histórico",
      h1: "Restaurante de mariscos en Cartagena",
      lead: "Sea food en el Centro Histórico: langostinos a la brasa o al sartén, pulpo, mejillones, langosta de temporada y pesca del día. Abierto todos los días desde el mediodía.",
      destacado: `Platos de mar desde ${min}`,
      verPlatos: "Ver platos y precios",
      resenasT: "Lo que dicen de nuestros mariscos",
      faq: [
        ["¿Cuánto cuestan los mariscos en Sabine?", `Las entradas y ensaladas de mar van de ${eMin} a ${eMax} y los platos fuertes de ${fMin} a ${fMax}. La langosta a la parrilla es de temporada y se cobra según el precio del día. La propina es voluntaria.`],
        ["¿Hay langosta todos los días?", "Es de temporada y depende de la disponibilidad. Para confirmarla, escríbenos al WhatsApp 318 353 4907."],
        ["¿Tienen ceviche?", "No está en la carta, pero sí hay crudo de pargo y tartar de atún. Además, el brunch de los sábados (10:30 a. m. a 1:30 p. m.) tiene estación de ceviche y sushi."],
        ["¿Dónde queda?", "En el Centro Comercial La Serrezuela, pisos 2 y 3, Carrera 11 #39-21, en el Centro Histórico de Cartagena."],
        ["¿Qué horario tienen?", "Todos los días de 12:00 m. a 11:00 p. m."],
        ["¿Y si alguien de la mesa no come mariscos?", "También hay cortes Angus, costillas ahumadas, hamburguesas, pasta y ensaladas."],
      ],
    },
    en: {
      title: "Seafood restaurant in Cartagena's Old Town | Prawns, lobster & fish · Sabine",
      description: `Seafood in Cartagena's walled city: grilled prawns, octopus, mussels, seasonal lobster, salmon and catch of the day. Dishes from COP ${min}. Book online.`,
      kicker: "La Serrezuela · Walled City",
      h1: "Seafood restaurant in Cartagena's Old Town",
      lead: "Prawns from the grill or the pan, octopus, mussels, seasonal lobster and catch of the day. Open every day from noon.",
      destacado: `Seafood from COP ${min}`,
      verPlatos: "See dishes and prices",
      resenasT: "What guests say about our seafood",
      faq: [
        ["How much is seafood at Sabine?", `Seafood starters and salads run from COP ${eMin} to ${eMax}, and mains from COP ${fMin} to ${fMax}. Grilled lobster is seasonal and charged at market price. Tipping is optional.`],
        ["Is lobster available every day?", "It's seasonal and depends on availability. To check, message us on WhatsApp at +57 318 353 4907."],
        ["Do you serve ceviche?", "It's not on the main menu, but we do serve snapper crudo and tuna tartare. Our Saturday brunch (10:30 a.m. to 1:30 p.m.) also has a ceviche and sushi station."],
        ["Where are you?", "At La Serrezuela, floors 2 and 3, Carrera 11 #39-21, inside Cartagena's walled city."],
        ["What are your hours?", "Every day from 12:00 p.m. to 11:00 p.m."],
        ["What if someone in my group doesn't eat seafood?", "We also serve Angus steaks, smoked ribs, burgers, pasta and salads."],
      ],
    },
  },
  secciones: [
    {
      id: "langostinos",
      titulo: { es: "Langostinos, pulpo y langosta", en: "Prawns, octopus and lobster" },
      desc: { es: "Del sartén, de la brasa o en pan brioche.", en: "From the pan, the grill or on brioche." },
      platos: LANGOSTINOS,
      fotos: [
        { src: "jumbo-shrimp-roll-sabine", alt: { es: "Jumbo shrimp roll en pan brioche con mantequilla de ajo", en: "Jumbo shrimp roll on brioche with garlic butter" } },
      ],
    },
    {
      id: "pescados",
      titulo: { es: "Pescados", en: "Fish" },
      desc: { es: "Salmón, corvina y pesca entera.", en: "Salmon, corvina and whole fish." },
      platos: PESCADOS,
      fotos: [
        { src: "salmon-al-sarten-sabine-cartagena", alt: { es: "Filete de salmón al sartén con espinaca en Sabine", en: "Pan-seared salmon fillet with spinach at Sabine" } },
      ],
    },
    {
      id: "entradas",
      titulo: { es: "Entradas y ensalada de mar", en: "Seafood starters and salad" },
      desc: { es: "Platos fríos para empezar o compartir.", en: "Cold dishes to start or share." },
      platos: ENTRADAS,
      fotos: [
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
