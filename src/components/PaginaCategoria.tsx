// Página de una categoría de la carta (mariscos, hamburguesas…), con el diseño de /carnes (22-dic-2026).
// Los datos de cada una están en src/data/<categoria>.ts. Sin video ni animaciones de entrada: el texto y la foto se ven
// de inmediato en el celular.
import { useEffect, type MouseEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { Star } from "lucide-react";
import { useLanguage, type Lang } from "@/contexts/LanguageContext";
import Seo from "@/components/Seo";
import Navbar from "@/components/Navbar";
import MenuNav from "@/components/MenuNav";
import LocationSection from "@/components/LocationSection";
import ReservationSection from "@/components/ReservationSection";
import Footer from "@/components/Footer";
import { trackReservationClick, type ReserveLocation } from "@/lib/gtm";
import {
  usePrecomproUrl,
  refreshPrecomproHrefOnClick,
} from "@/lib/attribution";
import { formatoPrecio, ofertas, RUTA_MENU } from "@/lib/carta";
import { GOOGLE } from "@/data/carnes";
import type {
  FotoCategoria,
  PaginaCategoriaConfig,
  PlatoCategoria,
} from "@/data/categorias";

const SITE = "https://sabinebistro.com";

const COMUN = {
  es: {
    google: `${GOOGLE.nota.es} en Google · ${GOOGLE.total} reseñas`,
    reservar: "Reservar mesa",
    menu: "Ver el menú completo",
    precios: "Precios en pesos colombianos, con impuestos incluidos.",
    precioDia: "Precio del día",
    fuente: "Reseña en Google",
    faqT: "Antes de venir",
  },
  en: {
    google: `${GOOGLE.nota.en} on Google · ${GOOGLE.total} reviews`,
    reservar: "Book a table",
    menu: "See the full menu",
    precios: "Prices in Colombian pesos (COP), taxes included.",
    precioDia: "Market price",
    fuente: "Google review",
    faqT: "Before you come",
  },
};

const Foto = ({
  carpeta,
  foto,
  lang,
  className = "",
  eager = false,
}: {
  carpeta: string;
  foto: FotoCategoria;
  lang: Lang;
  className?: string;
  eager?: boolean;
}) => (
  <img
    src={`/${carpeta}/${foto.src}.webp`}
    srcSet={`/${carpeta}/${foto.src}-600.webp 600w, /${carpeta}/${foto.src}.webp 900w`}
    sizes="(min-width: 768px) 45vw, 100vw"
    alt={foto.alt[lang]}
    loading={eager ? "eager" : "lazy"}
    {...(eager ? { fetchpriority: "high" } : {})}
    className={`object-cover ${className}`}
  />
);

const Lista = ({ platos, lang }: { platos: PlatoCategoria[]; lang: Lang }) => (
  <ul className="border-t border-border/60">
    {platos.map(({ item, nombre, desc }) => {
      const i = item[lang];
      const sinPrecio = i.precio == null && !i.precios?.length;
      return (
        <li key={item.es.nombre} className="py-5 border-b border-border/60">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-display text-xl md:text-2xl text-foreground/95">
              {nombre[lang]}
            </h3>
            {i.precio != null && (
              <span className="font-body text-base text-primary whitespace-nowrap">
                {formatoPrecio(i.precio)}
              </span>
            )}
            {sinPrecio && (
              <span className="font-body text-sm text-primary whitespace-nowrap">
                {COMUN[lang].precioDia}
              </span>
            )}
          </div>
          <p className="font-elegant text-base text-foreground/70 leading-relaxed mt-1">
            {desc[lang]}
          </p>
          {i.precios?.map((p) => (
            <p
              key={p.etiqueta}
              className="flex justify-between gap-4 font-body text-sm text-foreground/70 mt-2"
            >
              <span>{p.etiqueta}</span>
              <span className="text-primary">{formatoPrecio(p.precio)}</span>
            </p>
          ))}
        </li>
      );
    })}
  </ul>
);

const PaginaCategoria = ({ config }: { config: PaginaCategoriaConfig }) => {
  const { pathname } = useLocation();
  const { lang: langContexto, setLang } = useLanguage();
  // Una URL por idioma: manda la URL, como en el resto de páginas.
  const lang: Lang = pathname.startsWith("/en") ? "en" : "es";
  useEffect(() => {
    if (langContexto !== lang) setLang(lang);
  }, [lang]); // eslint-disable-line react-hooks/exhaustive-deps

  const t = { ...COMUN[lang], ...config.textos[lang] };
  const url = SITE + config.ruta[lang];
  const ogImage = SITE + config.og;
  const precomproUrl = usePrecomproUrl();
  const primera = config.secciones[0];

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

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "Sabine Bistró & Lounge",
    url,
    image: ogImage,
    description: t.description,
    servesCuisine: config.cocina[lang],
    priceRange: "$$$",
    telephone: "+57 318 353 4907",
    acceptsReservations: true,
    hasMenu: {
      "@type": "Menu",
      url: SITE + RUTA_MENU[lang],
      inLanguage: lang,
      hasMenuSection: config.secciones.map((s) => ({
        "@type": "MenuSection",
        name: s.titulo[lang],
        hasMenuItem: s.platos.map((p) => ({
          "@type": "MenuItem",
          name: p.nombre[lang],
          description: p.desc[lang],
          ...ofertas(p.item[lang]),
        })),
      })),
    },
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
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "12:00",
        closes: "23:00",
      },
    ],
    sameAs: [
      "https://www.instagram.com/sabinebistro/",
      "https://www.facebook.com/sabinebistro/",
      "https://www.youtube.com/@SabineBistro",
    ],
  };

  const h2 =
    "font-display text-3xl md:text-4xl font-light text-foreground/95 leading-tight";
  const alto = (n: number) =>
    n > 1
      ? "w-full h-60 sm:h-80 md:h-[340px]"
      : "w-full h-80 sm:h-[28rem] md:h-[560px]";

  return (
    <>
      <Seo
        lang={lang}
        title={t.title}
        description={t.description}
        canonical={url}
        ogImage={ogImage}
        ogType="restaurant"
        jsonLd={jsonLd}
        alternates={{ es: SITE + config.ruta.es, en: SITE + config.ruta.en }}
      />
      <main>
        <Navbar ctaVariant="precompro" />

        <section className="relative isolate md:grid md:grid-cols-2 min-h-[100svh] md:min-h-[680px] md:h-[100svh] flex items-end">
          <div className="absolute inset-x-0 top-0 h-[64%] -z-10 md:relative md:h-full md:z-auto md:order-2 overflow-hidden">
            <Foto
              carpeta={config.carpeta}
              foto={config.hero}
              lang={lang}
              eager
              className="w-full h-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background from-5% via-background/60 via-30% to-transparent to-60% md:hidden" />
            <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-background/90 to-transparent" />
          </div>
          <div className="w-full px-6 pb-12 pt-32 md:px-12 lg:px-20 md:pb-0 md:pt-20 md:self-center">
            <p className="font-body text-xs tracking-[0.2em] uppercase text-primary mb-4">
              {t.kicker}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-foreground leading-[1.08] text-balance">
              {t.h1}
            </h1>
            <p className="font-elegant text-lg md:text-xl text-foreground/85 leading-relaxed mt-5 max-w-lg">
              {t.lead}
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 mt-6 font-body text-sm text-foreground/85">
              <span className="inline-flex items-center gap-2">
                <Star
                  size={15}
                  className="fill-primary text-primary"
                  aria-hidden="true"
                />
                {t.google}
              </span>
              <span>{t.destacado}</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-5 mt-8">
              <Reservar lugar={config.track.hero} />
              <a
                href={`#${primera.id}`}
                className="text-center font-body text-sm text-foreground/85 underline underline-offset-8 decoration-primary/60 hover:text-primary transition-colors"
              >
                {t.verPlatos}
              </a>
            </div>
          </div>
        </section>

        <MenuNav lang={lang} actual={config.key} />

        {config.secciones.map((s, n) => {
          const ultima = n === config.secciones.length - 1;
          return (
            <section
              key={s.id}
              id={s.id}
              className={`${n % 2 ? "bg-dark-gradient" : "bg-background"} py-16 md:py-28 px-6 md:px-12 scroll-mt-16`}
            >
              <div
                className={`mx-auto ${s.fotos.length ? "max-w-6xl grid md:grid-cols-2 gap-10 md:gap-16 items-start" : "max-w-3xl"}`}
              >
                {s.fotos.length > 0 && (
                  <div
                    className={`grid ${s.fotos.length > 1 ? "grid-cols-2 md:grid-cols-1" : "grid-cols-1"} gap-3 md:gap-6 md:sticky md:top-28 ${n % 2 ? "md:order-2" : ""}`}
                  >
                    {s.fotos.map((f) => (
                      <Foto
                        key={f.src}
                        carpeta={config.carpeta}
                        foto={f}
                        lang={lang}
                        className={alto(s.fotos.length)}
                      />
                    ))}
                  </div>
                )}
                <div>
                  <h2 className={h2}>{s.titulo[lang]}</h2>
                  <p className="font-elegant text-lg text-foreground/70 mt-4 mb-8">
                    {s.desc[lang]}
                  </p>
                  <Lista platos={s.platos} lang={lang} />
                  {ultima && (
                    <>
                      <p className="font-body text-xs text-foreground/60 mt-5">
                        {t.precios}
                      </p>
                      <div className="flex flex-col sm:flex-row sm:items-center gap-5 mt-8">
                        <Reservar lugar={config.track.menu} />
                        <Link
                          to={RUTA_MENU[lang]}
                          className="text-center font-body text-sm text-foreground/85 underline underline-offset-8 decoration-primary/60 hover:text-primary transition-colors"
                        >
                          {t.menu}
                        </Link>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </section>
          );
        })}

        <section
          id="resenas"
          className={`${config.secciones.length % 2 ? "bg-dark-gradient" : "bg-background"} py-16 md:py-24 px-6 md:px-12`}
        >
          <div className="max-w-6xl mx-auto">
            <h2 className={h2}>{t.resenasT}</h2>
            <div className="grid md:grid-cols-3 gap-8 md:gap-12 mt-10">
              {config.resenas[lang].map((r) => (
                <figure
                  key={r.nombre}
                  className="border-t border-primary/50 pt-6"
                >
                  <blockquote className="font-elegant text-lg text-foreground/85 leading-relaxed">
                    “{r.texto}”
                  </blockquote>
                  <figcaption className="font-body text-sm text-foreground/60 mt-4">
                    {r.nombre} · {t.fuente} · {r.fecha}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* <details> y no el acordeón: las respuestas quedan en el HTML que lee Google. */}
        <section
          id="preguntas"
          className={`${config.secciones.length % 2 ? "bg-background" : "bg-dark-gradient"} py-16 md:py-24 px-6 md:px-12`}
        >
          <div className="max-w-3xl mx-auto">
            <h2 className={h2}>{t.faqT}</h2>
            <div className="mt-8 border-t border-border/60">
              {t.faq.map(([q, a]) => (
                <details
                  key={q}
                  className="group border-b border-border/60 py-5"
                >
                  <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden flex justify-between gap-6 font-elegant text-lg text-foreground/90 hover:text-primary transition-colors">
                    {q}
                    <span
                      aria-hidden="true"
                      className="text-primary transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="font-elegant text-base text-foreground/70 leading-relaxed mt-3">
                    {a}
                  </p>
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

export default PaginaCategoria;
