import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type Lang = "es" | "en";

type Dict = Record<string, string>;

const translations: Record<Lang, Dict> = {
  es: {
    // Navbar
    "nav.home": "Inicio",
    "nav.menu": "Menú",
    "nav.brunch": "Brunch",
    "nav.contact": "Contacto",
    "nav.location": "Ubicación",
    "nav.reserve": "Reservar Mesa",
    "nav.reserve_brunch": "Reservar Brunch",
    "nav.reserve_whatsapp": "Reservar por WhatsApp",
    // Hero
    "hero.tagline": "Bistro & Lounge",
    "hero.h1": "Restaurante en Cartagena, en el corazón de La Serrezuela",
    "hero.subtitle": "Cortes importados, ahumador, coctelería de autor y música en vivo en el Centro Histórico.",
    "hero.cta": "Reservar Mesa",
    // About
    "about.title": "Un restaurante en Cartagena con alma de bistró",
    "about.p1": "Sabine Bistró & Lounge es un restaurante en Cartagena de Indias, en La Serrezuela: el primer American Bistró con alma francesa del Centro Histórico.",
    "about.p2": "Sabine reúne técnica francesa, sabores americanos y una atmósfera sensorial única. Ingredientes frescos, cortes importados, ahumados de Tennessee y coctelería elegante definen nuestra propuesta. Cada detalle —iluminación, arquitectura, música y servicio— está pensado para una experiencia cálida, íntima y memorable.",
    "exp.title": "Carnes, ahumados y coctelería de autor",
    // Experience
    "exp.intro": "Disfruta almuerzos, cenas, cocteles y noches lounge en un ambiente cálido y sofisticado, con una propuesta gastronómica variada y una atmósfera ideal para cada ocasión.",
    "exp.specialties": "Especialidades",
    "exp.music": "Música",
    "exp.s1": "Cortes importados",
    "exp.s2": "Cocciones en ahumador",
    "exp.s3": "Entradas icónicas: panceta acevichada, coliflor rostizada, tiradito de res",
    "exp.s4": "Pizzas al horno de leña y opciones vegetarianas elevadas",
    "exp.m1": "Jazz & Blues: jueves y domingos",
    "exp.m2": "DJ Nights: viernes y sábado",
    // Location
    "loc.title": "Restaurante en el Centro Histórico de Cartagena",
    "loc.subtitle": "En La Serrezuela, ícono arquitectónico y cultural de Cartagena",
    "loc.address": "Dirección",
    "loc.addressLine2": "Centro Comercial La Serrezuela, Pisos 2 y 3",
    "loc.addressLine3": "Centro Histórico, Cartagena de Indias",
    "loc.hours": "Horario",
    "loc.hoursLine1": "Todos los días",
    "loc.contact": "Contacto",
    "loc.directions": "Cómo Llegar",
    // Occasions
    "occ.kicker": "Para cada ocasión",
    "occ.title": "Un plan para cada ocasión en Cartagena",
    "occ.romantic.title": "Cena romántica",
    "occ.romantic.desc": "Luz baja, terraza y jazz los jueves y domingos.",
    "occ.romantic.cta": "Planear la cena",
    "occ.events.title": "Cumpleaños y celebraciones",
    "occ.events.desc": "Mesas para grupos y eventos privados o corporativos.",
    "occ.events.cta": "Celebrar en Sabine",
    "occ.music.title": "Noches de jazz y DJ",
    "occ.music.desc": "Jazz & Blues los jueves y domingos; DJ los viernes y sábados.",
    "occ.music.cta": "Ver la programación",
    "occ.brunch.title": "Brunch de los sábados",
    "occ.brunch.desc": "De 10:30 a. m. a 1:30 p. m., dulce y salado, con coctelería.",
    "occ.brunch.cta": "Ver el brunch",
    // Reviews
    "rev.kicker": "Opiniones",
    "rev.title": "Lo que dicen de nuestro restaurante en Cartagena",
    "rev.count": "reseñas en Google",
    "rev.source": "Reseña en Google",
    // FAQ
    "faq.kicker": "Antes de venir",
    "faq.title": "Preguntas frecuentes",
    "faq.q1": "¿Dónde queda Sabine?",
    "faq.a1": "En el Centro Comercial La Serrezuela, pisos 2 y 3, Carrera 11 #39-21, en el Centro Histórico de Cartagena de Indias.",
    "faq.q2": "¿Qué horario tiene el restaurante?",
    "faq.a2": "Abrimos todos los días de 12:00 m. a 11:00 p. m. El brunch es los sábados de 10:30 a. m. a 1:30 p. m.",
    "faq.q3": "¿Hay que reservar?",
    "faq.a3": "Te lo recomendamos, sobre todo de jueves a sábado. Puedes reservar en línea en segundos o escribirnos por WhatsApp.",
    "faq.q4": "¿Tienen música en vivo?",
    "faq.a4": "Sí. Jazz & Blues los jueves y domingos, y DJ los viernes y sábados.",
    "faq.q5": "¿Puedo celebrar un cumpleaños o un evento?",
    "faq.a5": "Claro. Recibimos grupos, cumpleaños y eventos privados o corporativos. Escríbenos y te ayudamos a armarlo.",
    "faq.q6": "¿Qué tipo de comida sirven?",
    "faq.a6": "Cocina de American Bistró con técnica francesa: cortes importados, cocciones en ahumador, pizzas al horno de leña, opciones vegetarianas y coctelería de autor.",
    "faq.q7": "¿Qué restaurante me recomiendan en el Centro Histórico de Cartagena?",
    "faq.a7": "Depende del plan. Si buscas carnes, coctelería y música en vivo en el mismo lugar, Sabine es una buena opción: está en La Serrezuela, abre todos los días de 12:00 m. a 11:00 p. m. y tiene 4,5 en Google con más de 330 reseñas.",
    "faq.q8": "¿Sabine tiene bar?",
    "faq.a8": "Sí. Tenemos bar y lounge con coctelería de autor, abierto todos los días hasta las 11:00 p. m., con DJ los viernes y sábados.",
    // Recomendado (bloque "mejores restaurantes en Cartagena")
    "rec.kicker": "Recomendado en Cartagena",
    "rec.title": "¿Buscas los mejores restaurantes en Cartagena? Esto es lo que encuentras en Sabine",
    "rec.intro": "Si estás armando tu lista de restaurantes recomendados en Cartagena, Sabine junta en un solo lugar lo que la gente más valora: buena carne, buenos cocteles y buen ambiente, en pleno Centro Histórico.",
    "rec.meat.title": "Carnes y ahumados",
    "rec.meat.desc": "Cortes importados y cocciones lentas en ahumador. Nominados a los Premios La Barra 2026 en la categoría Parrilla y Ahumados.",
    "rec.bar.title": "Bar y lounge",
    "rec.bar.desc": "Coctelería de autor para empezar la noche o quedarte después de la cena.",
    "rec.music.title": "Música en vivo",
    "rec.music.desc": "Jazz & Blues los jueves y domingos, DJ los viernes y sábados.",
    "rec.place.title": "En el Centro Histórico",
    "rec.place.desc": "Pisos 2 y 3 de La Serrezuela, con terraza.",
    "rec.reviews.title": "Lo que dicen",
    "rec.reviews.desc": "4,5 en Google con más de 330 reseñas.",
    "rec.cta.reserve": "Reservar mesa",
    "rec.cta.menu": "Ver el menú",
    // Reservation
    "res.title": "Reserva tu experiencia",
    "res.subtitle": "Cada visita a Sabine es una ocasión especial. Reserva tu mesa y déjate sorprender.",
    // Footer
    "footer.addr": "C.C. La Serrezuela, Pisos 2 y 3 · Centro Histórico, Cartagena",
    "footer.hours": "Todos los días · 12:00 PM — 11:00 PM",
    // Brunch
    "brunch.hero.title": "Brunch en Cartagena — Sábados 10:30 a.m. a 1:30 p.m.",
    "brunch.hero.subtitle": "Bistró americano, coctelería y ambiente único en Sabine Bistro & Lounge",
    "brunch.hero.cta": "Reservar Brunch",
    "brunch.about.title": "Brunch de bistró americano los sábados en el corazón de Cartagena",
    "brunch.about.p1": "Cada sábado, Sabine Bistro & Lounge abre las puertas de su brunch en La Serrezuela, uno de los espacios más icónicos de Cartagena. Nuestro brunch combina el alma de un bistró americano con la sofisticación de un bistro contemporáneo: platos frescos, especialidades ahumadas, opciones dulces y saladas, coctelería propia y una ambientación cuidada al detalle. Reserva tu brunch en Cartagena y vive una experiencia gastronómica única en el Centro Histórico.",
    "brunch.cta.title": "Reserva tu brunch este sábado",
    "brunch.cta.button": "Reservar Brunch",
    "brunch.placeholder": "Imagen brunch pendiente",
    // Contact
    "contact.hero.title": "Contacto y Ubicación",
    "contact.hero.subtitle": "Sabine Bistro & Lounge — La Serrezuela, Centro Histórico de Cartagena",
    "contact.info.title": "Contacto",
    "contact.info.subtitle": "Reservas, eventos privados y consultas",
    "contact.info.hours.title": "Horario",
    "contact.info.hours.value": "Todos los días · 12:00 PM — 11:00 PM",
    "contact.cta.title": "Comunícate con nosotros",
    "contact.cta.subtitle": "Para reservas, eventos privados y corporativos",
    "contact.reservations.label": "Reservas",
    "contact.reservations.button": "Reservar por WhatsApp",
    "contact.events.label": "Para eventos privados y corporativos",
    "contact.events.button": "Consultar por evento",
    "contact.phone1": "+57 318 353 4907",
  },
  en: {
    // Navbar
    "nav.home": "Home",
    "nav.menu": "Menu",
    "nav.brunch": "Brunch",
    "nav.contact": "Contact",
    "nav.location": "Location",
    "nav.reserve": "Book a Table",
    "nav.reserve_brunch": "Book Brunch",
    "nav.reserve_whatsapp": "Book via WhatsApp",
    // Hero
    "hero.tagline": "Bistro & Lounge",
    "hero.h1": "Restaurant in Cartagena, in the heart of La Serrezuela",
    "hero.subtitle": "Imported cuts, smoker, signature cocktails and live music in the Historic Center.",
    "hero.cta": "Book a Table",
    // About
    "about.title": "A restaurant in Cartagena with a bistro soul",
    "about.p1": "Sabine Bistró & Lounge is a restaurant in Cartagena de Indias, at La Serrezuela: the first American Bistro with a French soul in the Historic Center.",
    "about.p2": "Sabine blends French technique, American flavors and a one-of-a-kind sensory atmosphere. Fresh ingredients, imported cuts, Tennessee smoked specialties and elegant cocktails define our concept. Every detail —lighting, architecture, music and service— is crafted for a warm, intimate and memorable experience.",
    "exp.title": "Steaks, smoked dishes and signature cocktails",
    // Experience
    "exp.intro": "Enjoy lunches, dinners, cocktails and lounge nights in a warm, sophisticated setting, with a diverse culinary offering and an atmosphere perfect for every occasion.",
    "exp.specialties": "Specialties",
    "exp.music": "Music",
    "exp.s1": "Imported cuts",
    "exp.s2": "Smoker-cooked dishes",
    "exp.s3": "Iconic starters: cured pork belly ceviche, roasted cauliflower, beef tiradito",
    "exp.s4": "Wood-fired pizzas and elevated vegetarian options",
    "exp.m1": "Jazz & Blues: Thursdays and Sundays",
    "exp.m2": "DJ Nights: Fridays and Saturdays",
    // Location
    "loc.title": "Restaurant in Cartagena's Historic Center",
    "loc.subtitle": "At La Serrezuela, architectural and cultural icon of Cartagena",
    "loc.address": "Address",
    "loc.addressLine2": "La Serrezuela Mall, Floors 2 and 3",
    "loc.addressLine3": "Historic Center, Cartagena de Indias",
    "loc.hours": "Hours",
    "loc.hoursLine1": "Every day",
    "loc.contact": "Contact",
    "loc.directions": "Get Directions",
    // Occasions
    "occ.kicker": "For every occasion",
    "occ.title": "A plan for every occasion in Cartagena",
    "occ.romantic.title": "Romantic dinner",
    "occ.romantic.desc": "Low lights, terrace and jazz on Thursdays and Sundays.",
    "occ.romantic.cta": "Plan your dinner",
    "occ.events.title": "Birthdays and celebrations",
    "occ.events.desc": "Tables for groups and private or corporate events.",
    "occ.events.cta": "Celebrate at Sabine",
    "occ.music.title": "Jazz and DJ nights",
    "occ.music.desc": "Jazz & Blues on Thursdays and Sundays; a DJ on Fridays and Saturdays.",
    "occ.music.cta": "See the lineup",
    "occ.brunch.title": "Saturday brunch",
    "occ.brunch.desc": "10:30 a.m. to 1:30 p.m., sweet and savory, with cocktails.",
    "occ.brunch.cta": "See the brunch",
    // Reviews
    "rev.kicker": "Reviews",
    "rev.title": "What guests say about our restaurant in Cartagena",
    "rev.count": "Google reviews",
    "rev.source": "Google review",
    // FAQ
    "faq.kicker": "Before you come",
    "faq.title": "Frequently asked questions",
    "faq.q1": "Where is Sabine?",
    "faq.a1": "At La Serrezuela Mall, floors 2 and 3, Carrera 11 #39-21, in the Historic Center of Cartagena de Indias.",
    "faq.q2": "What are the opening hours?",
    "faq.a2": "We are open every day from 12:00 p.m. to 11:00 p.m. Brunch is on Saturdays from 10:30 a.m. to 1:30 p.m.",
    "faq.q3": "Do I need a reservation?",
    "faq.a3": "We recommend it, especially Thursday to Saturday. You can book online in seconds or message us on WhatsApp.",
    "faq.q4": "Do you have live music?",
    "faq.a4": "Yes. Jazz & Blues on Thursdays and Sundays, and DJ on Fridays and Saturdays.",
    "faq.q5": "Can I celebrate a birthday or an event?",
    "faq.a5": "Of course. We host groups, birthdays and private or corporate events. Message us and we will help you plan it.",
    "faq.q6": "What kind of food do you serve?",
    "faq.a6": "American Bistro cuisine with French technique: imported cuts, smoker cooking, wood-fired pizzas, vegetarian options and signature cocktails.",
    "faq.q7": "Which restaurant do you recommend in Cartagena's Old Town?",
    "faq.a7": "It depends on your plans. If you want steaks, cocktails and live music in one place, Sabine is a good choice: it's at La Serrezuela, open every day from 12:00 p.m. to 11:00 p.m., and rated 4.5 on Google with over 330 reviews.",
    "faq.q8": "Does Sabine have a bar?",
    "faq.a8": "Yes. We have a bar and lounge with signature cocktails, open every day until 11:00 p.m., with a DJ on Fridays and Saturdays.",
    // Recommended ("best restaurants in Cartagena" block)
    "rec.kicker": "Recommended in Cartagena",
    "rec.title": "Looking for the best restaurants in Cartagena? Here's what you'll find at Sabine",
    "rec.intro": "If you're putting together your list of recommended restaurants in Cartagena, Sabine brings together what people value most in one place: great meat, great cocktails and a great atmosphere, right in the Old Town.",
    "rec.meat.title": "Steaks and smoked meats",
    "rec.meat.desc": "Imported cuts and slow-cooked dishes from our smoker. Nominated for the Premios La Barra 2026 in the Grill & Smoked category.",
    "rec.bar.title": "Bar and lounge",
    "rec.bar.desc": "Signature cocktails to start the night or stay after dinner.",
    "rec.music.title": "Live music",
    "rec.music.desc": "Jazz & Blues on Thursdays and Sundays, DJ on Fridays and Saturdays.",
    "rec.place.title": "In the Old Town",
    "rec.place.desc": "Floors 2 and 3 of La Serrezuela, with a terrace.",
    "rec.reviews.title": "What guests say",
    "rec.reviews.desc": "4.5 on Google with over 330 reviews.",
    "rec.cta.reserve": "Book a table",
    "rec.cta.menu": "See the menu",
    // Reservation
    "res.title": "Book your experience",
    "res.subtitle": "Every visit to Sabine is a special occasion. Book your table and let us surprise you.",
    // Footer
    "footer.addr": "La Serrezuela Mall, Floors 2 and 3 · Historic Center, Cartagena",
    "footer.hours": "Every day · 12:00 PM — 11:00 PM",
    // Brunch
    "brunch.hero.title": "Brunch in Cartagena — Saturdays 10:30 a.m. to 1:30 p.m.",
    "brunch.hero.subtitle": "American bistro, craft cocktails and unique atmosphere at Sabine Bistro & Lounge",
    "brunch.hero.cta": "Book Brunch",
    "brunch.about.title": "American bistro brunch on Saturdays in the heart of Cartagena",
    "brunch.about.p1": "Every Saturday, Sabine Bistro & Lounge opens the doors of its brunch at La Serrezuela, one of Cartagena's most iconic spaces. Our brunch combines the soul of an American bistro with the sophistication of a contemporary bistro: fresh dishes, smoked specialties, sweet and savory options, craft cocktails, and thoughtfully curated ambiance. Book your brunch in Cartagena old town and enjoy a unique dining experience.",
    "brunch.cta.title": "Book your brunch this Saturday",
    "brunch.cta.button": "Book Brunch",
    "brunch.placeholder": "Brunch image coming soon",
    // Contact
    "contact.hero.title": "Contact & Location",
    "contact.hero.subtitle": "Sabine Bistro & Lounge — La Serrezuela, Cartagena Old Town",
    "contact.info.title": "Contact",
    "contact.info.subtitle": "Reservations, private events and inquiries",
    "contact.info.hours.title": "Hours",
    "contact.info.hours.value": "Every day · 12:00 PM — 11:00 PM",
    "contact.cta.title": "Get in touch",
    "contact.cta.subtitle": "For reservations, private events and corporate bookings",
    "contact.reservations.label": "Reservations",
    "contact.reservations.button": "Book via WhatsApp",
    "contact.events.label": "For private and corporate events",
    "contact.events.button": "Inquire about an event",
    "contact.phone1": "+57 318 353 4907",
  },
};

interface Ctx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<Ctx | undefined>(undefined);

/** Idioma fijado por la URL (/en/… = inglés, /menu = español) o null si la página sigue la preferencia guardada. */
export const idiomaDeRuta = (path: string): Lang | null =>
  path === "/en" || path.startsWith("/en/") ? "en" : path === "/" || path === "/menu" || path === "/menu/carta" || path === "/brunch" || path === "/carnes" || path === "/mariscos" || path === "/hamburguesas" || path === "/cena-romantica" || path === "/cumpleanos" || path === "/musica-en-vivo" || path === "/new-light" ? "es" : null;

export const LanguageProvider = ({ children, initialLang }: { children: ReactNode; initialLang?: Lang }) => {
  // La primera pintura usa el idioma de la URL (español por defecto), igual que el HTML prerenderizado,
  // para que React lo retome sin diferencias. La preferencia guardada se aplica justo después de montar.
  const [lang, setLangState] = useState<Lang>(() => {
    if (initialLang) return initialLang;
    if (typeof window === "undefined") return "es";
    return idiomaDeRuta(window.location.pathname) ?? "es";
  });

  useEffect(() => {
    const saved = localStorage.getItem("lang");
    if ((saved === "en" || saved === "es") && saved !== lang && !idiomaDeRuta(window.location.pathname)) setLangState(saved);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    localStorage.setItem("lang", lang);
    document.documentElement.lang = lang;
    // GTM: expose current language on every page
    if (typeof window !== "undefined") {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ language: lang });
    }
  }, [lang]);

  const setLang = (l: Lang) => {
    if (l === lang) return;
    if (typeof window !== "undefined") {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "language_change",
        language_from: lang,
        language_to: l,
      });
    }
    setLangState(l);
  };
  const t = (key: string) => translations[lang][key] ?? key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
};
