// /menu y /en/menu: página de entrada a las cartas (22-dic-2026, como la de NIA). Una tarjeta por carta;
// cada una lleva a su URL. La carta completa con precios vive en /menu/carta (ver src/data/menuCartas.ts).
import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage, type Lang } from "@/contexts/LanguageContext";
import Seo from "@/components/Seo";
import Navbar from "@/components/Navbar";
import LocationSection from "@/components/LocationSection";
import Footer from "@/components/Footer";
import { trackReservationClick } from "@/lib/gtm";
import { usePrecomproUrl, refreshPrecomproHrefOnClick } from "@/lib/attribution";
import { CARTAS, RUTA_HUB } from "@/data/menuCartas";

const SITE = "https://sabinebistro.com";
const OG_IMAGE = `${SITE}/hero-pagina-menu-sabine.jpg`;

const TEXTOS = {
  es: {
    title: "Menú de Sabine | Steak house, mariscos, hamburguesas y brunch en Cartagena",
    description:
      "Menú de Sabine Bistró & Lounge en La Serrezuela, Centro Histórico de Cartagena: carta completa con precios, steak house, mariscos, hamburguesas Angus y brunch all you can eat los sábados.",
    kicker: "La Serrezuela · Centro Histórico",
    h1: "Menú",
    h1em: "Sabine",
    lead: "Elige la carta que quieres ver. Abrimos todos los días de 12:00 m. a 11:00 p. m.; el brunch, los sábados de 10:30 a. m. a 1:30 p. m.",
    ver: "Ver carta",
    reservarT: "¿Ya sabes qué vas a pedir?",
    reservar: "Reservar mesa",
    inicio: "Inicio",
  },
  en: {
    title: "Sabine menu | Steakhouse, seafood, burgers and brunch in Cartagena",
    description:
      "Sabine Bistro & Lounge menu at La Serrezuela, Cartagena's Old Town: full menu with prices, steakhouse, seafood, Angus burgers and all-you-can-eat Saturday brunch.",
    kicker: "La Serrezuela · Old Town",
    h1: "Menu",
    h1em: "Sabine",
    lead: "Pick the menu you want to see. Open every day from 12:00 p.m. to 11:00 p.m.; brunch on Saturdays from 10:30 a.m. to 1:30 p.m.",
    ver: "See menu",
    reservarT: "Know what you'll order?",
    reservar: "Book a table",
    inicio: "Home",
  },
};

const MenuHub = () => {
  const { pathname } = useLocation();
  const lang: Lang = pathname.startsWith("/en") ? "en" : "es";
  const { lang: langContexto, setLang } = useLanguage();
  useEffect(() => {
    if (langContexto !== lang) setLang(lang);
  }, [lang]); // eslint-disable-line react-hooks/exhaustive-deps

  const t = TEXTOS[lang];
  const url = SITE + RUTA_HUB[lang];
  const precomproUrl = usePrecomproUrl();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: t.title,
    url,
    inLanguage: lang,
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: t.inicio, item: SITE + (lang === "es" ? "/" : "/en/") },
        { "@type": "ListItem", position: 2, name: t.h1, item: url },
      ],
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: CARTAS.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.nombre[lang], url: SITE + c.ruta[lang] })),
    },
  };

  return (
    <>
      <Seo
        lang={lang}
        title={t.title}
        description={t.description}
        canonical={url}
        ogImage={OG_IMAGE}
        jsonLd={jsonLd}
        alternates={{ es: SITE + RUTA_HUB.es, en: SITE + RUTA_HUB.en }}
      />
      <main>
        <Navbar ctaVariant="precompro" />

        <section className="pt-32 md:pt-40 pb-10 md:pb-14 px-6 md:px-12 text-center">
          <nav aria-label={lang === "es" ? "Migas de pan" : "Breadcrumb"} className="mb-8">
            <ol className="flex justify-center items-center gap-2 font-body text-[11px] tracking-[0.2em] uppercase text-foreground/50">
              <li>
                <Link to={lang === "es" ? "/" : "/en/"} className="hover:text-primary transition-colors">
                  {t.inicio}
                </Link>
              </li>
              <li aria-hidden="true">›</li>
              <li aria-current="page" className="text-foreground/80">
                {t.h1}
              </li>
            </ol>
          </nav>
          <p className="font-body text-xs tracking-[0.4em] uppercase text-primary mb-4">{t.kicker}</p>
          <h1 className="font-display text-4xl md:text-6xl font-light">
            {t.h1} <span className="italic text-gold-gradient">{t.h1em}</span>
          </h1>
          <div className="gold-divider mt-6" />
          <p className="font-elegant text-lg md:text-xl text-foreground/80 mt-6 max-w-2xl mx-auto leading-relaxed">{t.lead}</p>
        </section>

        <section className="px-6 md:px-12 pb-20 md:pb-28">
          <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {CARTAS.map((c, i) => (
              <Link key={c.key} to={c.ruta[lang]} className="group block">
                <div className="relative overflow-hidden aspect-[4/5] bg-card">
                  <img
                    src={c.foto}
                    alt={c.alt[lang]}
                    loading={i === 0 ? "eager" : "lazy"}
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                  <h2 className="absolute left-0 right-0 bottom-0 p-5 flex items-baseline justify-between gap-3 font-display text-3xl md:text-4xl font-light text-foreground">
                    {c.nombre[lang]}
                    <span aria-hidden="true" className="font-body text-base text-primary transition-transform duration-500 group-hover:translate-x-1">
                      →
                    </span>
                  </h2>
                </div>
                <p className="font-elegant text-base md:text-lg text-foreground/75 mt-4 leading-relaxed">{c.desc[lang]}</p>
                <span className="inline-block mt-3 font-body text-[11px] tracking-[0.3em] uppercase text-primary/90 border-b border-primary/40 group-hover:border-primary pb-1 transition-colors">
                  {t.ver}
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="bg-dark-gradient py-16 md:py-20 px-6 md:px-12 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-light">{t.reservarT}</h2>
          <a
            href={precomproUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              refreshPrecomproHrefOnClick(e);
              trackReservationClick("menu_hub_cta");
            }}
            className="inline-block mt-8 px-8 py-3 border border-primary text-primary font-body text-xs tracking-[0.3em] uppercase hover:bg-primary hover:text-primary-foreground transition-colors duration-500"
          >
            {t.reservar}
          </a>
        </section>

        <LocationSection />
        <Footer />
      </main>
    </>
  );
};

export default MenuHub;
