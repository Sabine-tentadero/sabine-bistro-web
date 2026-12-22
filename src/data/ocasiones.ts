// Páginas por ocasión (22-dic-2026): cena romántica, cumpleaños y música en vivo. Las arma
// src/components/PaginaOcasion.tsx. Solo datos que Sabine ya publica (horario, jazz y DJ, terraza,
// eventos) y reseñas reales de 5 estrellas de la ficha de Google (bajadas por API el 22-dic).
// Búsquedas al mes en Cartagena (18-dic): cena romántica ~520 · cumpleaños ~460 · música en vivo ~160.
import type { Lang } from "@/contexts/LanguageContext";
import type { ReserveLocation } from "@/lib/gtm";
import type { Resena } from "@/data/categorias";
import { platos, type Plato } from "@/data/platos";

type T = Record<Lang, string>;

export type OcasionKey = "romantica" | "cumpleanos" | "musica";

export interface FotoOcasion {
  src: string; // archivo en public/ocasiones/, sin extensión (<src>.webp de 900 px y <src>-600.webp)
  alt: T;
}

export interface PaginaOcasionConfig {
  key: OcasionKey;
  ruta: T;
  nombre: T; // para las migas de pan y los enlaces entre ocasiones
  hero: FotoOcasion;
  fotos: [FotoOcasion, FotoOcasion];
  og: string;
  track: ReserveLocation;
  /** Botón secundario de WhatsApp (eventos privados), si aplica. */
  whatsapp?: { texto: T; mensaje: string };
  agenda?: { dia: T; plan: T }[];
  textos: Record<
    Lang,
    {
      title: string;
      description: string;
      kicker: string;
      h1: string;
      lead: string;
      destacado: string;
      planT: string;
      planIntro: string;
      puntos: [string, string][];
      pedirT: string;
      pedirIntro: string;
      resenasT: string;
      faq: [string, string][];
    }
  >;
  platos: Plato[];
  resenas: Record<Lang, Resena[]>;
}

const UBICACION: T = {
  es: "En los pisos 2 y 3 del Centro Comercial La Serrezuela, en el Centro Histórico de Cartagena (Carrera 11 #39-21).",
  en: "On floors 2 and 3 of La Serrezuela mall, in Cartagena's Old Town (Carrera 11 #39-21).",
};
const HORARIO: T = {
  es: "Abrimos todos los días de 12:00 m. a 11:00 p. m.",
  en: "We're open every day from 12:00 p.m. to 11:00 p.m.",
};
const MUSICA: T = {
  es: "Jazz & Blues en vivo los jueves y domingos, y DJ los viernes y sábados.",
  en: "Live Jazz & Blues on Thursdays and Sundays, and a DJ on Fridays and Saturdays.",
};

export const ROMANTICA: PaginaOcasionConfig = {
  key: "romantica",
  ruta: { es: "/cena-romantica", en: "/en/romantic-dinner" },
  nombre: { es: "Cena romántica", en: "Romantic dinner" },
  hero: {
    src: "cena-romantica-mesa-sabine",
    alt: {
      es: "Mesa para dos con copas y luz cálida en el salón de Sabine, Cartagena",
      en: "Table for two with wine glasses and warm light at Sabine, Cartagena",
    },
  },
  fotos: [
    {
      src: "salon-de-noche-sabine",
      alt: {
        es: "Salón de Sabine de noche, con mesas puestas y luz baja",
        en: "Sabine's dining room at night, with set tables and low light",
      },
    },
    {
      src: "lounge-sillones-sabine",
      alt: {
        es: "Lounge de Sabine con sillones y lámparas de papel",
        en: "Sabine lounge with armchairs and paper lamps",
      },
    },
  ],
  og: "/ocasiones/cena-romantica-og.jpg",
  track: "romantica_cta",
  textos: {
    es: {
      title:
        "Cena romántica en Cartagena | Restaurante romántico en el Centro Histórico · Sabine",
      description:
        "Cena romántica en Cartagena en Sabine Bistró & Lounge, La Serrezuela: luz baja, terraza, jazz los jueves y domingos, cortes Angus, mariscos y coctelería de autor. Reserva tu mesa.",
      kicker: "La Serrezuela · Centro Histórico",
      h1: "Cena romántica en Cartagena",
      lead: "Luz baja, mesas con espacio para conversar, terraza y jazz los jueves y domingos. Un restaurante romántico en el Centro Histórico para un aniversario, una cita o una noche porque sí.",
      destacado: "Abierto todos los días hasta las 11:00 p. m.",
      planT: "Una noche para dos en Sabine",
      planIntro:
        "Lo que hace que una cena se sienta especial está en los detalles: la luz, la música y el tiempo para hablar.",
      puntos: [
        [
          "Ambiente para hablar",
          "Luz cálida, cortinas y mesas con espacio. La música acompaña sin tapar la conversación.",
        ],
        [
          "Terraza y lounge",
          "Después de cenar, la noche sigue con un coctel de autor en la terraza o en el lounge.",
        ],
        [
          "Jazz & Blues en vivo",
          "Los jueves y domingos hay jazz y blues en vivo; los viernes y sábados, DJ.",
        ],
        [
          "Para una fecha especial",
          "Si es un aniversario o un cumpleaños, cuéntalo al hacer la reserva.",
        ],
      ],
      pedirT: "Qué pedir para dos",
      pedirIntro:
        "Una entrada fresca para compartir y un plato fuerte cada uno: cortes Angus a la parrilla o mariscos.",
      resenasT: "Lo que dicen las parejas",
      faq: [
        [
          "¿Sabine es un buen restaurante para una cena romántica?",
          "Sí. Tiene luz baja, mesas con espacio para conversar, terraza y lounge, y música en vivo suave los jueves y domingos. Muchas parejas vienen a celebrar aniversarios y cumpleaños.",
        ],
        [
          "¿Tienen terraza?",
          "Sí. Además del salón y el lounge, Sabine tiene terraza. Si la prefieres, indícalo al reservar.",
        ],
        ["¿Qué días hay música en vivo?", MUSICA.es],
        [
          "¿Hay que reservar?",
          "Te recomendamos reservar, sobre todo para la noche. Puedes hacerlo en línea desde el botón Reservar mesa.",
        ],
        ["¿Dónde queda?", UBICACION.es],
        ["¿Qué horario tienen?", HORARIO.es],
      ],
    },
    en: {
      title: "Romantic dinner in Cartagena's Old Town | Sabine Bistro & Lounge",
      description:
        "Romantic dinner in Cartagena at Sabine Bistro & Lounge, La Serrezuela: low lights, a terrace, jazz on Thursdays and Sundays, Angus steaks, seafood and signature cocktails. Book your table.",
      kicker: "La Serrezuela · Old Town",
      h1: "Romantic dinner in Cartagena",
      lead: "Low lights, tables with room to talk, a terrace and jazz on Thursdays and Sundays. A romantic restaurant in the Old Town for an anniversary, a date or just because.",
      destacado: "Open every day until 11:00 p.m.",
      planT: "A night for two at Sabine",
      planIntro:
        "What makes a dinner feel special is in the details: the light, the music and time to talk.",
      puntos: [
        [
          "Room to talk",
          "Warm light, curtains and well-spaced tables. The music sets the mood without drowning out the conversation.",
        ],
        [
          "Terrace and lounge",
          "After dinner, keep the night going with a signature cocktail on the terrace or in the lounge.",
        ],
        [
          "Live Jazz & Blues",
          "Live jazz and blues on Thursdays and Sundays; a DJ on Fridays and Saturdays.",
        ],
        [
          "For a special date",
          "If it's an anniversary or a birthday, mention it when you book.",
        ],
      ],
      pedirT: "What to order for two",
      pedirIntro:
        "A fresh starter to share and a main each: grilled Angus steaks or seafood.",
      resenasT: "What couples say",
      faq: [
        [
          "Is Sabine a good restaurant for a romantic dinner?",
          "Yes. It has low lights, tables with room to talk, a terrace and a lounge, and soft live music on Thursdays and Sundays. Many couples come to celebrate anniversaries and birthdays.",
        ],
        [
          "Do you have a terrace?",
          "Yes. Besides the dining room and the lounge, Sabine has a terrace. If you'd like to sit there, mention it when you book.",
        ],
        ["Which days is there live music?", MUSICA.en],
        [
          "Do I need a reservation?",
          "We recommend booking, especially for dinner. You can do it online with the Book a table button.",
        ],
        ["Where are you?", UBICACION.en],
        ["What are your hours?", HORARIO.en],
      ],
    },
  },
  platos: platos(
    "Tartar de atún",
    "NY steak a la parrilla",
    "Langostinos a la parrilla",
    "Salmón al sartén",
  ),
  resenas: {
    es: [
      {
        nombre: "Maribel C.",
        fecha: "Ago 2026",
        texto:
          "Fuimos a celebrar nuestro aniversario y cumplió todas nuestras expectativas.",
      },
      {
        nombre: "Francisco H.",
        fecha: "Jun 2026",
        texto:
          "Fui con mi esposa a cenar y nos brindaron una gran experiencia.",
      },
      {
        nombre: "JDMW",
        fecha: "Sep 2025",
        texto:
          "Lugar muy bonito con espacios acogedores y perfecto para una cita, cena en familia o comida de negocios o con amigos.",
      },
    ],
    en: [
      {
        nombre: "Alexis G.",
        fecha: "Feb 2026",
        texto:
          "I loved Sabine! This was me & my husband's favorite restaurant!",
      },
      {
        nombre: "Jon S.",
        fecha: "Apr 2024",
        texto: "Ambience beautiful - wonderful music. Food - incredible.",
      },
      {
        nombre: "Victor S.",
        fecha: "Jan 2024",
        texto:
          "Excellent Restaurant, superb service. The live music was soft, very good.",
      },
    ],
  },
};

export const CUMPLEANOS: PaginaOcasionConfig = {
  key: "cumpleanos",
  ruta: { es: "/cumpleanos", en: "/en/birthday-celebrations" },
  nombre: {
    es: "Cumpleaños y celebraciones",
    en: "Birthdays and celebrations",
  },
  hero: {
    src: "cumpleanos-celebracion-sabine",
    alt: {
      es: "Grupo de amigas celebrando con champaña en Sabine, Cartagena",
      en: "Group of friends celebrating with champagne at Sabine, Cartagena",
    },
  },
  fotos: [
    {
      src: "mesa-para-compartir-sabine",
      alt: {
        es: "Mesa con platos para compartir en Sabine: costillas, tacos y entradas",
        en: "Table with sharing plates at Sabine: ribs, tacos and starters",
      },
    },
    {
      src: "amigas-lounge-sabine",
      alt: {
        es: "Amigas en el lounge de Sabine frente al bar",
        en: "Friends in the Sabine lounge in front of the bar",
      },
    },
  ],
  og: "/ocasiones/cumpleanos-og.jpg",
  track: "cumpleanos_cta",
  whatsapp: {
    texto: { es: "Cotizar un evento", en: "Plan a private event" },
    mensaje:
      "Hola, vengo de la página de cumpleaños de sabinebistro.com y quiero cotizar un evento",
  },
  textos: {
    es: {
      title:
        "Restaurante para celebrar cumpleaños en Cartagena | Sabine, Centro Histórico",
      description:
        "Celebra tu cumpleaños en Cartagena en Sabine Bistró & Lounge, La Serrezuela: mesas para grupos, platos para compartir, coctelería de autor y DJ los viernes y sábados. Eventos privados y corporativos.",
      kicker: "La Serrezuela · Centro Histórico",
      h1: "Celebra tu cumpleaños en Cartagena",
      lead: "Mesas para grupos, platos para compartir, coctelería de autor y DJ los viernes y sábados. Un restaurante para celebrar en pleno Centro Histórico.",
      destacado: "También eventos privados y corporativos",
      planT: "Un cumpleaños en Sabine",
      planIntro:
        "Para celebrar con la pareja, los amigos o la familia: buena comida al centro de la mesa y una noche que sigue en el bar.",
      puntos: [
        [
          "Mesas para grupos",
          "Recibimos grupos de amigos y familia. Reserva con tiempo y dinos cuántos van a ser.",
        ],
        [
          "Para compartir",
          "Costillas ahumadas, picanha, langostinos y hamburguesas Angus para pedir al centro.",
        ],
        [
          "La noche sigue",
          "Coctelería de autor en el bar y el lounge, con DJ los viernes y sábados.",
        ],
        [
          "Eventos privados",
          "Si buscas algo más grande, organizamos eventos privados y corporativos. Escríbenos por WhatsApp y te ayudamos a armarlo.",
        ],
      ],
      pedirT: "Qué pedir para compartir",
      pedirIntro:
        "Platos que llegan al centro de la mesa y alcanzan para todos.",
      resenasT: "Lo que dicen quienes celebraron con nosotros",
      faq: [
        [
          "¿Puedo celebrar un cumpleaños en Sabine?",
          "Claro. Recibimos cumpleaños de pareja, de amigos y de familia. Reserva tu mesa en línea y cuéntanos en la reserva que es una celebración.",
        ],
        [
          "¿Reciben grupos grandes?",
          "Sí. Para grupos grandes o si quieres un espacio para tu grupo, escríbenos por WhatsApp al 318 353 4907 y te ayudamos.",
        ],
        [
          "¿Hacen eventos privados o corporativos?",
          "Sí. Organizamos eventos privados y corporativos. Escríbenos por WhatsApp con la fecha y el número de personas y te enviamos la propuesta.",
        ],
        ["¿Qué días hay DJ?", MUSICA.es],
        ["¿Dónde queda?", UBICACION.es],
        ["¿Qué horario tienen?", HORARIO.es],
      ],
    },
    en: {
      title:
        "Birthday restaurant in Cartagena's Old Town | Sabine Bistro & Lounge",
      description:
        "Celebrate your birthday in Cartagena at Sabine Bistro & Lounge, La Serrezuela: tables for groups, sharing plates, signature cocktails and a DJ on Fridays and Saturdays. Private and corporate events.",
      kicker: "La Serrezuela · Old Town",
      h1: "Celebrate your birthday in Cartagena",
      lead: "Tables for groups, sharing plates, signature cocktails and a DJ on Fridays and Saturdays. A restaurant to celebrate in the heart of the Old Town.",
      destacado: "Private and corporate events too",
      planT: "A birthday at Sabine",
      planIntro:
        "Celebrate with your partner, friends or family: great food in the middle of the table and a night that carries on at the bar.",
      puntos: [
        [
          "Tables for groups",
          "We welcome groups of friends and family. Book ahead and tell us how many you'll be.",
        ],
        [
          "Made to share",
          "Smoked ribs, picanha, jumbo prawns and Angus burgers to order for the table.",
        ],
        [
          "The night goes on",
          "Signature cocktails at the bar and in the lounge, with a DJ on Fridays and Saturdays.",
        ],
        [
          "Private events",
          "Looking for something bigger? We host private and corporate events. Message us on WhatsApp and we'll help you plan it.",
        ],
      ],
      pedirT: "What to order for the table",
      pedirIntro:
        "Plates that land in the middle of the table, with enough for everyone.",
      resenasT: "What guests who celebrated with us say",
      faq: [
        [
          "Can I celebrate a birthday at Sabine?",
          "Of course. We host birthdays for couples, friends and families. Book your table online and mention in the reservation that it's a celebration.",
        ],
        [
          "Do you take large groups?",
          "Yes. For large groups or a space for your party, message us on WhatsApp at +57 318 353 4907 and we'll help.",
        ],
        [
          "Do you host private or corporate events?",
          "Yes. We host private and corporate events. Send us the date and number of guests on WhatsApp and we'll send you a proposal.",
        ],
        ["Which days is there a DJ?", MUSICA.en],
        ["Where are you?", UBICACION.en],
        ["What are your hours?", HORARIO.en],
      ],
    },
  },
  platos: platos(
    "Costillas ahumadas",
    "Picanha Angus",
    "Langostinos a la parrilla",
    "Cheeseburger Angus",
  ),
  resenas: {
    es: [
      {
        nombre: "Estefani D.",
        fecha: "Nov 2026",
        texto:
          "Fuimos para celebrar el cumpleaños de una amiga y nos encantó la experiencia. Seguro que volveremos!!",
      },
      {
        nombre: "Juan Pablo O.",
        fecha: "Sep 2025",
        texto:
          "Durante una celebración de cumpleaños, escogimos este restaurante por el tipo de comida y el ambiente tan elegante. La comida es espectacular, el servicio es muy bueno.",
      },
      {
        nombre: "Luis B.",
        fecha: "Dic 2023",
        texto:
          "A mi esposa le encantó para celebrar su cumpleaños y la sorprendí con tan hermoso restaurante 10 de 10.",
      },
    ],
    en: [
      {
        nombre: "Daniel U.",
        fecha: "Aug 2023",
        texto:
          "I went with a big group and we tried a little bit of everything. After we ate they put us upstairs in the lounge and it was really nice.",
      },
      {
        nombre: "James M.",
        fecha: "Jul 2026",
        texto:
          "Make the reservations for upstairs where there's a DJ and more sophisticated feel.",
      },
      {
        nombre: "Jorge S.",
        fecha: "Dec 2025",
        texto:
          "This restaurant is a gem! The fish, meats, and drinks... simply exquisite! It was a sublime experience.",
      },
    ],
  },
};

export const MUSICA_EN_VIVO: PaginaOcasionConfig = {
  key: "musica",
  ruta: { es: "/musica-en-vivo", en: "/en/live-music" },
  nombre: { es: "Música en vivo", en: "Live music" },
  hero: {
    src: "musica-en-vivo-sabine",
    alt: {
      es: "Banda de jazz tocando en vivo en el lounge de Sabine, Cartagena",
      en: "Jazz band playing live in the Sabine lounge, Cartagena",
    },
  },
  fotos: [
    {
      src: "lounge-lamparas-bar-sabine",
      alt: {
        es: "Lounge de Sabine con lámparas de papel y el bar al fondo",
        en: "Sabine lounge with paper lamps and the bar in the back",
      },
    },
    {
      src: "coctel-romero-sabine",
      alt: {
        es: "Coctel de autor con romero en el bar de Sabine",
        en: "Signature cocktail with rosemary at the Sabine bar",
      },
    },
  ],
  og: "/ocasiones/musica-en-vivo-og.jpg",
  track: "musica_cta",
  agenda: [
    {
      dia: { es: "Jueves", en: "Thursday" },
      plan: { es: "Jazz & Blues en vivo", en: "Live Jazz & Blues" },
    },
    { dia: { es: "Viernes", en: "Friday" }, plan: { es: "DJ", en: "DJ" } },
    { dia: { es: "Sábado", en: "Saturday" }, plan: { es: "DJ", en: "DJ" } },
    {
      dia: { es: "Domingo", en: "Sunday" },
      plan: { es: "Jazz & Blues en vivo", en: "Live Jazz & Blues" },
    },
  ],
  textos: {
    es: {
      title:
        "Restaurante con música en vivo en Cartagena | Jazz, blues y DJ · Sabine",
      description:
        "Restaurante con música en vivo en Cartagena: Jazz & Blues los jueves y domingos y DJ los viernes y sábados en Sabine Bistró & Lounge, La Serrezuela. Cena, coctelería de autor y lounge.",
      kicker: "La Serrezuela · Centro Histórico",
      h1: "Música en vivo en Cartagena",
      lead: "Jazz & Blues los jueves y domingos, DJ los viernes y sábados. Cena, coctelería de autor y lounge en pleno Centro Histórico.",
      destacado: "Abierto todos los días hasta las 11:00 p. m.",
      planT: "La música de la semana",
      planIntro:
        "Música suave para cenar y conversar entre semana, y más ritmo el fin de semana.",
      puntos: [
        [
          "Jazz & Blues",
          "Música en vivo los jueves y domingos, a un volumen que deja conversar.",
        ],
        [
          "DJ Nights",
          "Los viernes y sábados la noche sube de ritmo en el lounge.",
        ],
        [
          "Coctelería de autor",
          "Cocteles de la casa en el bar, para empezar la noche o quedarse después de la cena.",
        ],
      ],
      pedirT: "Qué pedir con la música",
      pedirIntro: "Entradas para picar y platos para seguir la noche.",
      resenasT: "Lo que dicen de la música",
      faq: [
        ["¿Qué días hay música en vivo?", MUSICA.es],
        [
          "¿Se puede conversar con la música?",
          "Sí. El jazz y el blues de los jueves y domingos son suaves, para cenar y conversar. Los viernes y sábados, con DJ, la noche tiene más ritmo.",
        ],
        [
          "¿Hay que reservar?",
          "Te recomendamos reservar, sobre todo los fines de semana. Puedes hacerlo en línea desde el botón Reservar mesa.",
        ],
        [
          "¿Tienen bar?",
          "Sí. Tenemos bar y lounge con coctelería de autor, abiertos todos los días hasta las 11:00 p. m.",
        ],
        ["¿Dónde queda?", UBICACION.es],
      ],
    },
    en: {
      title:
        "Restaurant with live music in Cartagena | Jazz, blues and DJ · Sabine",
      description:
        "Restaurant with live music in Cartagena: Jazz & Blues on Thursdays and Sundays and a DJ on Fridays and Saturdays at Sabine Bistro & Lounge, La Serrezuela. Dinner, signature cocktails and lounge.",
      kicker: "La Serrezuela · Old Town",
      h1: "Live music in Cartagena",
      lead: "Jazz & Blues on Thursdays and Sundays, a DJ on Fridays and Saturdays. Dinner, signature cocktails and a lounge in the heart of the Old Town.",
      destacado: "Open every day until 11:00 p.m.",
      planT: "This week's music",
      planIntro:
        "Soft music for dinner and conversation during the week, and more rhythm on weekends.",
      puntos: [
        [
          "Jazz & Blues",
          "Live music on Thursdays and Sundays, at a volume that lets you talk.",
        ],
        [
          "DJ Nights",
          "On Fridays and Saturdays the night picks up in the lounge.",
        ],
        [
          "Signature cocktails",
          "House cocktails at the bar, to start the night or stay after dinner.",
        ],
      ],
      pedirT: "What to order with the music",
      pedirIntro: "Starters to nibble on and plates to keep the night going.",
      resenasT: "What guests say about the music",
      faq: [
        ["Which days is there live music?", MUSICA.en],
        [
          "Can you talk over the music?",
          "Yes. The jazz and blues on Thursdays and Sundays is soft, made for dinner and conversation. On Fridays and Saturdays the DJ brings more rhythm.",
        ],
        [
          "Do I need a reservation?",
          "We recommend booking, especially on weekends. You can do it online with the Book a table button.",
        ],
        [
          "Do you have a bar?",
          "Yes. We have a bar and lounge with signature cocktails, open every day until 11:00 p.m.",
        ],
        ["Where are you?", UBICACION.en],
      ],
    },
  },
  platos: platos(
    "Tartar de atún",
    "Langostinos a la parrilla",
    "Sándwich de carne ahumada",
    "Cheeseburger Angus",
  ),
  resenas: {
    es: [
      {
        nombre: "Daniel H.",
        fecha: "Sep 2026",
        texto:
          "El ambiente y la atmósfera es fenomenal, el sonido es envolvente. Buena música suave, se puede hablar sin esfuerzo por alzar la voz.",
      },
      {
        nombre: "Silvia G.",
        fecha: "Jul 2024",
        texto:
          "Excelente la comida y los cócteles. Muy buena atención y ambiente muy agradable con música en vivo.",
      },
      {
        nombre: "Kelly M.",
        fecha: "Oct 2023",
        texto:
          "Delicioso, exquisito todo desde la entrada hasta el postre, los cócteles, hubo música en vivo ese día jueves que estuvimos allí.",
      },
    ],
    en: [
      {
        nombre: "Laura T.",
        fecha: "Nov 2026",
        texto:
          "Hands down one of the best services in the city. The place has great music and is absolutely gorgeous. The food was amazing.",
      },
      {
        nombre: "Victor S.",
        fecha: "Jan 2024",
        texto:
          "Excellent Restaurant, superb service. The live music was soft, very good.",
      },
      {
        nombre: "Nolan P.",
        fecha: "Dec 2022",
        texto:
          "The interior is pretty cool and they even had live music. Probably one of the better restaurants in La Serrezuela.",
      },
    ],
  },
};

export const OCASIONES: PaginaOcasionConfig[] = [
  ROMANTICA,
  CUMPLEANOS,
  MUSICA_EN_VIVO,
];
