// Menú de la cena NEW LIGHT (flyer "NEW LIGHT · Menú de la cena" de Paula, 18-nov-2026).
// Los id deben coincidir con MENU_ES de api/nl-menu.js (lo comprueba src/test/newLightMenu.test.ts).

export type Tiempo = "canape" | "entrada" | "fuerte" | "postre";

export type Plato = { id: string; es: string; en: string; veg?: boolean };

export const TIEMPOS: Tiempo[] = ["canape", "entrada", "fuerte", "postre"];

export const MENU_NL: Record<Tiempo, Plato[]> = {
  canape: [
    {
      id: "cono-camarones",
      es: "Cono crujiente de camarones, aguacate y salsa Marie Rose picante",
      en: "Crispy cone with shrimp, avocado and spicy Marie Rose sauce",
    },
    {
      id: "tostada-cabra",
      es: "Tostada de queso de cabra y durazno",
      en: "Goat cheese and peach toast",
      veg: true,
    },
  ],
  entrada: [
    { id: "tartar-res", es: "Tartar de res y masa madre", en: "Beef tartare with sourdough" },
    {
      id: "crudo-pescado",
      es: "Crudo de pescado, aguacate, ají dulce y cítricos",
      en: "Fish crudo with avocado, sweet pepper and citrus",
    },
    {
      id: "zanahorias",
      es: "Zanahorias rostizadas sobre yogur de maracuyá, almendras tostadas, rúgula y vinagreta cítrica",
      en: "Roasted carrots over passion fruit yogurt, toasted almonds, arugula and citrus vinaigrette",
      veg: true,
    },
    {
      id: "portobello",
      es: "Portobello relleno de espinaca y crema de quesos, gratinado con parmesano",
      en: "Portobello stuffed with spinach and cheese cream, gratinated with parmesan",
      veg: true,
    },
  ],
  fuerte: [
    {
      id: "pesca",
      es: "Filete de pesca fresca, ikura bearnesa y ensalada de hinojo y pomelo",
      en: "Fresh catch fillet, ikura béarnaise and fennel and grapefruit salad",
    },
    {
      id: "entrecot",
      es: "Entrecot a la parrilla, pommes frites, mantequilla Café de Paris y jus de res",
      en: "Grilled entrecôte, pommes frites, Café de Paris butter and beef jus",
    },
    {
      id: "langostinos",
      es: "Langostinos encocados y cremoso de orzo al limón",
      en: "Coconut prawns with creamy lemon orzo",
    },
    {
      id: "coliflor",
      es: "Steak de coliflor rostizado sobre hummus de garbanzos, salsa de yogur y aceite de hierbas",
      en: "Roasted cauliflower steak over chickpea hummus, yogurt sauce and herb oil",
      veg: true,
    },
    {
      id: "orzo-hongos",
      es: "Orzo cremoso al parmesano, mix de hongos salteados y aceite de trufa",
      en: "Creamy parmesan orzo, sautéed mushroom mix and truffle oil",
      veg: true,
    },
  ],
  postre: [
    { id: "chocolate", es: "Chocolate en 3 texturas", en: "Chocolate in 3 textures" },
    { id: "tarta-vasca", es: "Tarta vasca de coco", en: "Coconut Basque cheesecake", veg: true },
  ],
};

export const AMENIDAD = {
  es: "Tabla de 2 carnes frías, 2 quesos, frutos secos, pan y uvas verdes",
  en: "Board with 2 cured meats, 2 cheeses, nuts, bread and green grapes",
};
