import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage, type Lang } from "@/contexts/LanguageContext";
import Seo from "@/components/Seo";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import BrunchAbout from "@/components/BrunchAbout";
import BrunchMenu, { PRECIOS_BRUNCH } from "@/components/BrunchMenu";
import BrunchGallery from "@/components/BrunchGallery";
import LocationSection from "@/components/LocationSection";
import BrunchCTA from "@/components/BrunchCTA";
import Footer from "@/components/Footer";
import MenuNav from "@/components/MenuNav";
import { trackWhatsAppClick } from "@/lib/gtm";

const WHATSAPP_BRUNCH =
  "https://wa.me/573183534907?text=Hola%2C+vengo+de+la+pagina+de+brunch+de+sabinebistro.com+y+me+gustaria+reservar+brunch+en+Sabine";

const OG_IMAGE =
  "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/c7a8b0dc-d2fc-4680-bba4-0c3973a81f9a/id-preview-4ba92d38--a49d1195-b401-4c4d-92d9-615a3fde61f8.lovable.app-1771813080601.png";

const SITE = "https://sabinebistro.com";
const RUTA_BRUNCH = { es: "/brunch", en: "/en/brunch" } as const;

const Brunch = () => {
  const { lang: langContexto, setLang, t } = useLanguage();
  // Una URL por idioma (/brunch y /en/brunch): manda la URL, como en el inicio y el menú.
  const { pathname } = useLocation();
  const lang: Lang = pathname.startsWith("/en") ? "en" : "es";
  useEffect(() => {
    if (langContexto !== lang) setLang(lang);
  }, [lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const url = SITE + RUTA_BRUNCH[lang];

  const seo = {
    es: {
      title: "Brunch de Bistró Americano en Cartagena Sábados 10:30 a.m. — 1:30 p.m. | Sabine Bistro & Lounge — La Serrezuela",
      description:
        "Brunch all you can eat los sábados de 10:30 a.m. a 1:30 p.m. en Sabine Bistro & Lounge, La Serrezuela, Cartagena: huevos al gusto, estaciones, sushi, ceviche y postres. $160.000 por persona, $80.000 niños. Reserva por WhatsApp.",
    },
    en: {
      title: "American Bistro Brunch in Cartagena Saturdays 10:30 a.m. — 1:30 p.m. | Sabine Bistro & Lounge — Old Town",
      description:
        "All-you-can-eat brunch every Saturday from 10:30 a.m. to 1:30 p.m. at Sabine Bistro & Lounge, La Serrezuela, Cartagena old town: eggs your way, food stations, sushi, ceviche and desserts. COP 160,000 per person, COP 80,000 kids. Book on WhatsApp.",
    },
  }[lang];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "Sabine Bistro & Lounge",
    url,
    image: OG_IMAGE,
    description: seo.description,
    servesCuisine: ["Brunch", "American Bistro", "Contemporary"],
    priceRange: "$$$",
    telephone: "+57 318 353 4907",
    acceptsReservations: WHATSAPP_BRUNCH,
    hasMenu: {
      "@type": "Menu",
      name: "Late Morning · All you can eat",
      url: `${url}#menu-brunch`,
      hasMenuSection: {
        "@type": "MenuSection",
        name: "Brunch",
        hasMenuItem: [
          { name: lang === "es" ? "Brunch por persona" : "Brunch per person", precio: PRECIOS_BRUNCH.adulto },
          { name: lang === "es" ? "Brunch niños (hasta 10 años)" : "Kids brunch (up to 10 years old)", precio: PRECIOS_BRUNCH.nino },
        ].map(({ name, precio }) => ({
          "@type": "MenuItem",
          name,
          offers: { "@type": "Offer", price: precio, priceCurrency: "COP" },
        })),
      },
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Carrera 11 #39-21, C.C. La Serrezuela, Pisos 2 y 3",
      addressLocality: "Cartagena de Indias",
      addressRegion: "Bolívar",
      postalCode: "130001",
      addressCountry: "CO",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 10.423,
      longitude: -75.551,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "10:30",
        closes: "13:30",
      },
    ],
    sameAs: [
      "https://www.instagram.com/sabinebistro/",
      "https://www.facebook.com/sabinebistro/",
      "https://www.youtube.com/@SabineBistro",
    ],
  };

  return (
    <>
      <Seo
        lang={lang}
        title={seo.title}
        description={seo.description}
        canonical={url}
        ogImage={OG_IMAGE}
        ogType="restaurant"
        jsonLd={jsonLd}
        alternates={{ es: SITE + RUTA_BRUNCH.es, en: SITE + RUTA_BRUNCH.en }}
      />
      <main>
        <Navbar ctaVariant="brunch" />
        <PageHero
          title={t("brunch.hero.title")}
          subtitle={t("brunch.hero.subtitle")}
          ctaLabel={t("brunch.hero.cta")}
          ctaHref={WHATSAPP_BRUNCH}
          onCtaClick={() => trackWhatsAppClick("brunch_hero_cta")}
          video={{ src: "/videos/brunch-hero.mp4", poster: "/videos/brunch-hero-poster.jpg", vertical: true }}
        />
        <MenuNav lang={lang} actual="brunch" />
        <BrunchAbout />
        <BrunchMenu />
        <BrunchGallery />
        <LocationSection />
        <BrunchCTA />
        <Footer hideFloatingButtons />
      </main>
    </>
  );
};

export default Brunch;
