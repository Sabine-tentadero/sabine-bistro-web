import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage, type Lang } from "@/contexts/LanguageContext";
import { grafo } from "@/lib/schema";
import Seo from "@/components/Seo";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PlatosSection from "@/components/PlatosSection";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import OccasionsSection from "@/components/OccasionsSection";
import ReviewsSection from "@/components/ReviewsSection";
import RecommendedSection from "@/components/RecommendedSection";
import FaqSection, { FAQ_KEYS } from "@/components/FaqSection";
import LocationSection from "@/components/LocationSection";
import ReservationSection from "@/components/ReservationSection";
import Footer from "@/components/Footer";

const OG_IMAGE =
  "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/c7a8b0dc-d2fc-4680-bba4-0c3973a81f9a/id-preview-4ba92d38--a49d1195-b401-4c4d-92d9-615a3fde61f8.lovable.app-1771813080601.png";

const SITE = "https://sabinebistro.com";
const RUTA_INICIO = { es: "/", en: "/en/" } as const;

const Index = () => {
  const { lang: langContexto, setLang, t } = useLanguage();
  // El inicio tiene una URL por idioma (/ y /en/), igual que el menú: manda la URL, no la preferencia guardada.
  const { pathname } = useLocation();
  const lang: Lang = pathname.startsWith("/en") ? "en" : "es";
  useEffect(() => {
    if (langContexto !== lang) setLang(lang);
  }, [lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const canonical = SITE + RUTA_INICIO[lang];

  const seo = {
    es: {
      title: "Restaurante en Cartagena · Sabine Bistro & Lounge, La Serrezuela",
      description:
        "Restaurante en Cartagena en La Serrezuela, Centro Histórico: cortes importados, ahumador, coctelería de autor, jazz y DJ. Abierto todos los días. Reserva tu mesa.",
    },
    en: {
      title: "Restaurant in Cartagena · Sabine Bistro & Lounge, La Serrezuela",
      description:
        "Restaurant in Cartagena at La Serrezuela, Historic Center: imported cuts, smoker, signature cocktails, jazz and DJ. Open every day. Book your table.",
    },
  }[lang];

  const jsonLd = grafo({
    lang,
    url: canonical,
    ...seo,
    image: OG_IMAGE,
    faq: FAQ_KEYS.map((k) => [t(`faq.q${k}`), t(`faq.a${k}`)]),
  });

  return (
    <>
      <Seo
        lang={lang}
        title={seo.title}
        description={seo.description}
        canonical={canonical}
        ogImage={OG_IMAGE}
        ogType="restaurant"
        jsonLd={jsonLd}
        alternates={{ es: SITE + RUTA_INICIO.es, en: SITE + RUTA_INICIO.en }}
      />
      <main>
        <Navbar ctaVariant="precompro" />
        <HeroSection />
        <PlatosSection />
        <AboutSection />
        <ExperienceSection />
        <OccasionsSection />
        <ReviewsSection />
        <RecommendedSection />
        <LocationSection />
        <FaqSection />
        <ReservationSection />
        <Footer />
      </main>
    </>
  );
};

export default Index;
