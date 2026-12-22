// /carnes y /en/steakhouse: página de destino de "restaurante de carnes" y "steakhouse" (Google Ads y búsqueda).
// Sin video ni animaciones de entrada: el texto y la foto se ven de inmediato en el celular.
import { useEffect, type MouseEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { Star } from "lucide-react";
import { useLanguage, type Lang } from "@/contexts/LanguageContext";
import Seo from "@/components/Seo";
import Navbar from "@/components/Navbar";
import LocationSection from "@/components/LocationSection";
import ReservationSection from "@/components/ReservationSection";
import Footer from "@/components/Footer";
import MenuNav from "@/components/MenuNav";
import { trackReservationClick, type ReserveLocation } from "@/lib/gtm";
import { usePrecomproUrl, refreshPrecomproHrefOnClick } from "@/lib/attribution";
import { formatoPrecio, ofertas, RUTA_MENU } from "@/lib/carta";
import { AHUMADOS, CORTES, GOOGLE, RANGO, RESENAS, RUTA_CARNES, type PlatoCarnes } from "@/data/carnes";

const SITE = "https://sabinebistro.com";
const OG_IMAGE = `${SITE}/carnes/carnes-sabine-og.jpg`;
const rango = ([a, b]: readonly [number, number]) => [formatoPrecio(a), formatoPrecio(b)];
const [cMin, cMax] = rango(RANGO.cortes);
const [aMin, aMax] = rango(RANGO.ahumados);

const TEXTOS = {
  es: {
    title: "Steak house en Cartagena | Restaurante de carnes · Sabine",
    description: `Steak house y restaurante de carnes en el Centro Histórico de Cartagena: rib eye, NY steak y picanha Angus, costillas y brisket ahumados con leña. Cortes desde ${cMin}. Reserva en línea.`,
    kicker: "La Serrezuela · Centro Histórico",
    h1: "Steak house en Cartagena",
    lead: "Restaurante de carnes en el Centro Histórico: cortes Angus certificado y costillas ahumadas con leña hasta 10 horas. Abierto todos los días desde el mediodía.",
    desde: `Cortes desde ${cMin}`,
    google: `${GOOGLE.nota.es} en Google · ${GOOGLE.total} reseñas`,
    reservar: "Reservar mesa",
    verCortes: "Ver cortes y precios",
    cortesT: "Cortes Angus a la parrilla y al sartén",
    cortesD: "Elige tu salsa: chimichurri, pimienta, bernesa o vino y balsámico.",
    ahumadosT: "Costillas y brisket ahumados con leña",
    ahumadosD: "Pasan entre 5 y 10 horas en el ahumador antes de llegar a tu mesa.",
    menu: "Ver el menú completo",
    precios: "Precios en pesos colombianos, con impuestos incluidos.",
    resenasT: "Lo que dicen de nuestras carnes",
    fuente: "Reseña en Google",
    faqT: "Antes de venir",
    altHero: "Corte de carne a la parrilla con fuego en la cocina de Sabine, Cartagena",
    altNy: "NY steak a la parrilla con ensalada verde y ajo rostizado en Sabine",
    altPicanha: "Picanha Angus en tajadas con ensalada verde en Sabine",
    altCostillas: "Costillas ahumadas con BBQ de la casa en Sabine",
    altChef: "Chef de Sabine terminando un plato de costillas ahumadas",
    faq: [
      ["¿Cuánto cuesta comer carne en Sabine?", `Los cortes van de ${cMin} a ${cMax} y los ahumados de ${aMin} a ${aMax}. Los cortes vienen con ensalada verde, habichuelas o papas. La propina es voluntaria.`],
      ["¿Dónde queda?", "En el Centro Comercial La Serrezuela, pisos 2 y 3, Carrera 11 #39-21, en el Centro Histórico de Cartagena."],
      ["¿Qué horario tienen?", "Todos los días de 12:00 m. a 11:00 p. m."],
      ["¿Hay que reservar?", "Te lo recomendamos, sobre todo de jueves a sábado. Reservas en línea en segundos."],
      ["¿Y si alguien de la mesa no come carne?", "También hay pescado, langostinos, pasta, ensaladas, hamburguesa vegetariana y coliflor al horno de leña."],
      ["¿Tienen música?", "Sí: jazz y blues los jueves y domingos, y DJ los viernes y sábados."],
    ],
  },
  en: {
    title: "Steakhouse in Cartagena's Old Town | Angus steaks & ribs · Sabine",
    description: `Steakhouse in Cartagena's walled city: certified Angus rib eye, NY strip and picanha, plus ribs and brisket smoked over firewood. Steaks from COP ${cMin}. Book online.`,
    kicker: "La Serrezuela · Walled City",
    h1: "Steakhouse in Cartagena's Old Town",
    lead: "Certified Angus steaks, plus ribs and brisket smoked over firewood for up to 10 hours. Open every day from noon.",
    desde: `Steaks from COP ${cMin}`,
    google: `${GOOGLE.nota.en} on Google · ${GOOGLE.total} reviews`,
    reservar: "Book a table",
    verCortes: "See steaks and prices",
    cortesT: "Angus steaks, grilled or pan-seared",
    cortesD: "Choose your sauce: chimichurri, peppercorn, béarnaise, or red wine and balsamic.",
    ahumadosT: "Ribs and brisket smoked over firewood",
    ahumadosD: "They spend 5 to 10 hours in our smoker before they reach your table.",
    menu: "See the full menu",
    precios: "Prices in Colombian pesos (COP), taxes included.",
    resenasT: "What guests say about our steaks and ribs",
    fuente: "Google review",
    faqT: "Before you come",
    altHero: "Steak on the grill with open flames in the kitchen at Sabine, Cartagena",
    altNy: "Grilled NY strip with green salad and roasted garlic at Sabine",
    altPicanha: "Sliced Angus picanha with green salad at Sabine",
    altCostillas: "Smoked ribs with house BBQ sauce at Sabine",
    altChef: "Sabine chef finishing a plate of smoked ribs",
    faq: [
      ["How much does a steak cost at Sabine?", `Steaks run from COP ${cMin} to ${cMax}, and smoked dishes from COP ${aMin} to ${aMax}. Steaks come with green salad, green beans or fries. Tipping is optional.`],
      ["Where are you?", "At La Serrezuela, floors 2 and 3, Carrera 11 #39-21, inside Cartagena's walled city."],
      ["What are your hours?", "Every day from 12:00 p.m. to 11:00 p.m."],
      ["Do I need a reservation?", "We recommend one, especially Thursday to Saturday. You can book online in seconds."],
      ["What if someone in my group doesn't eat meat?", "We also serve fish, prawns, pasta, salads, a veggie burger and wood-fired cauliflower."],
      ["Is there live music?", "Yes: jazz and blues on Thursdays and Sundays, and a DJ on Fridays and Saturdays."],
    ],
  },
};

const Foto = ({ src, alt, className = "", eager = false }: { src: string; alt: string; className?: string; eager?: boolean }) => (
  <img
    src={`/carnes/${src}.webp`}
    srcSet={`/carnes/${src}-600.webp 600w, /carnes/${src}.webp 900w`}
    sizes="(min-width: 768px) 45vw, 100vw"
    alt={alt}
    loading={eager ? "eager" : "lazy"}
    {...(eager ? { fetchpriority: "high" } : {})}
    className={`object-cover ${className}`}
  />
);

const Lista = ({ platos, lang }: { platos: PlatoCarnes[]; lang: Lang }) => (
  <ul className="border-t border-border/60">
    {platos.map(({ item, nombre, desc }) => (
      <li key={item.nombre} className="py-5 border-b border-border/60">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-xl md:text-2xl text-foreground/95">{nombre[lang]}</h3>
          {item.precio != null && <span className="font-body text-base text-primary whitespace-nowrap">{formatoPrecio(item.precio)}</span>}
        </div>
        <p className="font-elegant text-base text-foreground/70 leading-relaxed mt-1">{desc[lang]}</p>
        {item.precios?.map((p) => (
          <p key={p.etiqueta} className="flex justify-between gap-4 font-body text-sm text-foreground/70 mt-2">
            <span>{p.etiqueta.replace(/gr$/, "g")}</span>
            <span className="text-primary">{formatoPrecio(p.precio)}</span>
          </p>
        ))}
      </li>
    ))}
  </ul>
);

const Carnes = () => {
  const { pathname } = useLocation();
  const { lang: langContexto, setLang } = useLanguage();
  // Una URL por idioma: manda la URL, como en el inicio, el menú y el brunch.
  const lang: Lang = pathname.startsWith("/en") ? "en" : "es";
  useEffect(() => {
    if (langContexto !== lang) setLang(lang);
  }, [lang]); // eslint-disable-line react-hooks/exhaustive-deps

  const t = TEXTOS[lang];
  const url = SITE + RUTA_CARNES[lang];
  const precomproUrl = usePrecomproUrl();

  const Reservar = ({ lugar }: { lugar: ReserveLocation }) => (
    <a
      href={precomproUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e: MouseEvent<HTMLAnchorElement>) => {
        refreshPrecomproHrefOnClick(e);
        trackReservationClick(lugar);
      }}
      className="inline-block text-center font-body text-sm tracking-[0.15em] uppercase bg-primary text-primary-foreground hover:bg-primary/90 px-9 py-4 transition-colors duration-300"
    >
      {t.reservar}
    </a>
  );

  const seccionMenu = (name: string, platos: PlatoCarnes[]) => ({
    "@type": "MenuSection",
    name,
    hasMenuItem: platos.map((p) => ({ "@type": "MenuItem", name: p.nombre[lang], description: p.desc[lang], ...ofertas(p.item) })),
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "Sabine Bistró & Lounge",
    url,
    image: OG_IMAGE,
    description: t.description,
    servesCuisine: lang === "es" ? ["Steak house", "Carnes", "Ahumados", "Americana"] : ["Steakhouse", "Barbecue", "American"],
    priceRange: "$$$",
    telephone: "+57 318 353 4907",
    acceptsReservations: true,
    hasMenu: { "@type": "Menu", url: SITE + RUTA_MENU[lang], inLanguage: lang, hasMenuSection: [seccionMenu(t.cortesT, CORTES), seccionMenu(t.ahumadosT, AHUMADOS)] },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Carrera 11 #39-21, C.C. La Serrezuela, Pisos 2 y 3",
      addressLocality: "Cartagena de Indias",
      addressRegion: "Bolívar",
      postalCode: "130001",
      addressCountry: "CO",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "12:00",
        closes: "23:00",
      },
    ],
    sameAs: ["https://www.instagram.com/sabinebistro/", "https://www.facebook.com/sabinebistro/", "https://www.youtube.com/@SabineBistro"],
  };

  const h2 = "font-display text-3xl md:text-4xl font-light text-foreground/95 leading-tight";

  return (
    <>
      <Seo
        lang={lang}
        title={t.title}
        description={t.description}
        canonical={url}
        ogImage={OG_IMAGE}
        ogType="restaurant"
        jsonLd={jsonLd}
        alternates={{ es: SITE + RUTA_CARNES.es, en: SITE + RUTA_CARNES.en }}
      />
      <main>
        <Navbar ctaVariant="precompro" />

        <section className="relative isolate md:grid md:grid-cols-2 min-h-[100svh] md:min-h-[680px] md:h-[100svh] flex items-end">
          <div className="absolute inset-x-0 top-0 h-[64%] -z-10 md:relative md:h-full md:z-auto md:order-2 overflow-hidden">
            <Foto src="carne-a-la-parrilla-sabine" alt={t.altHero} eager className="w-full h-full" />
            <div className="absolute inset-0 bg-gradient-to-t from-background from-5% via-background/60 via-30% to-transparent to-60% md:hidden" />
            <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-background/90 to-transparent" />
          </div>
          <div className="w-full px-6 pb-12 pt-32 md:px-12 lg:px-20 md:pb-0 md:pt-20 md:self-center">
            <p className="font-body text-xs tracking-[0.2em] uppercase text-primary mb-4">{t.kicker}</p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-foreground leading-[1.08] text-balance">{t.h1}</h1>
            <p className="font-elegant text-lg md:text-xl text-foreground/85 leading-relaxed mt-5 max-w-lg">{t.lead}</p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 mt-6 font-body text-sm text-foreground/85">
              <span className="inline-flex items-center gap-2">
                <Star size={15} className="fill-primary text-primary" aria-hidden="true" />
                {t.google}
              </span>
              <span>{t.desde}</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-5 mt-8">
              <Reservar lugar="carnes_hero_cta" />
              <a href="#cortes" className="text-center font-body text-sm text-foreground/85 underline underline-offset-8 decoration-primary/60 hover:text-primary transition-colors">
                {t.verCortes}
              </a>
            </div>
          </div>
        </section>

        <MenuNav lang={lang} actual="carnes" />

        <section id="cortes" className="bg-background py-16 md:py-28 px-6 md:px-12 scroll-mt-16">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 md:gap-16 items-start">
            <div className="grid grid-cols-2 md:grid-cols-1 gap-3 md:gap-6 md:sticky md:top-28">
              <Foto src="ny-steak-sabine-cartagena" alt={t.altNy} className="w-full h-60 sm:h-80 md:h-[340px]" />
              <Foto src="picanha-angus-sabine-cartagena" alt={t.altPicanha} className="w-full h-60 sm:h-80 md:h-[340px]" />
            </div>
            <div>
              <h2 className={h2}>{t.cortesT}</h2>
              <p className="font-elegant text-lg text-foreground/70 mt-4 mb-8">{t.cortesD}</p>
              <Lista platos={CORTES} lang={lang} />
            </div>
          </div>
        </section>

        <section id="ahumados" className="bg-dark-gradient py-16 md:py-28 px-6 md:px-12 scroll-mt-16">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 md:gap-16 items-start">
            <div className="grid grid-cols-2 gap-3 md:gap-4 md:order-2">
              <Foto src="costillas-ahumadas-sabine-cartagena" alt={t.altCostillas} className="w-full h-60 sm:h-80 md:h-[460px]" />
              <Foto src="chef-sabine-emplatando-costillas" alt={t.altChef} className="w-full h-60 sm:h-80 md:h-[460px]" />
            </div>
            <div>
              <h2 className={h2}>{t.ahumadosT}</h2>
              <p className="font-elegant text-lg text-foreground/70 mt-4 mb-8">{t.ahumadosD}</p>
              <Lista platos={AHUMADOS} lang={lang} />
              <p className="font-body text-xs text-foreground/60 mt-5">{t.precios}</p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-5 mt-8">
                <Reservar lugar="carnes_menu_cta" />
                <Link to={RUTA_MENU[lang]} className="text-center font-body text-sm text-foreground/85 underline underline-offset-8 decoration-primary/60 hover:text-primary transition-colors">
                  {t.menu}
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section id="resenas" className="bg-background py-16 md:py-24 px-6 md:px-12">
          <div className="max-w-6xl mx-auto">
            <h2 className={h2}>{t.resenasT}</h2>
            <div className="grid md:grid-cols-3 gap-8 md:gap-12 mt-10">
              {RESENAS[lang].map((r) => (
                <figure key={r.nombre} className="border-t border-primary/50 pt-6">
                  <blockquote className="font-elegant text-lg text-foreground/85 leading-relaxed">“{r.texto}”</blockquote>
                  <figcaption className="font-body text-sm text-foreground/60 mt-4">
                    {r.nombre} · {t.fuente} · {r.fecha}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* <details> y no el acordeón: las respuestas quedan en el HTML que lee Google. */}
        <section id="preguntas" className="bg-dark-gradient py-16 md:py-24 px-6 md:px-12">
          <div className="max-w-3xl mx-auto">
            <h2 className={h2}>{t.faqT}</h2>
            <div className="mt-8 border-t border-border/60">
              {t.faq.map(([q, a]) => (
                <details key={q} className="group border-b border-border/60 py-5">
                  <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden flex justify-between gap-6 font-elegant text-lg text-foreground/90 hover:text-primary transition-colors">
                    {q}
                    <span aria-hidden="true" className="text-primary transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="font-elegant text-base text-foreground/70 leading-relaxed mt-3">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <LocationSection />
        <ReservationSection />
        <Footer />
      </main>
    </>
  );
};

export default Carnes;
