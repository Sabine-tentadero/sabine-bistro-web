import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage, type Lang } from "@/contexts/LanguageContext";
import { grafo } from "@/lib/schema";
import { RUTA_HUB } from "@/data/menuCartas";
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

  // El horario del brunch va en la descripción de su menú: como horario del restaurante diría que solo abre los sábados.
  const jsonLd = grafo({
    lang,
    url,
    ...seo,
    image: OG_IMAGE,
    migas: [[lang === "es" ? "Menú" : "Menu", SITE + RUTA_HUB[lang]], ["Brunch", url]],
    menu: {
      nombre: "Late Morning · All you can eat",
      descripcion: lang === "es" ? "Sábados de 10:30 a. m. a 1:30 p. m. Precios más impuesto al consumo." : "Saturdays from 10:30 a.m. to 1:30 p.m. Prices plus consumption tax.",
      secciones: [
        {
          nombre: "Brunch",
          platos: [
            { nombre: lang === "es" ? "Brunch por persona" : "Brunch per person", item: { precio: PRECIOS_BRUNCH.adulto, precios: null } },
            { nombre: lang === "es" ? "Brunch niños (hasta 10 años)" : "Kids brunch (up to 10 years old)", item: { precio: PRECIOS_BRUNCH.nino, precios: null } },
          ],
        },
      ],
    },
  });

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
