// Página de una ocasión (cena romántica, cumpleaños, música en vivo), 22-dic-2026. Mismo lenguaje visual que
// las páginas de carta. Datos en src/data/ocasiones.ts. Sin animaciones de entrada: el texto se ve de inmediato.
import { useEffect, type MouseEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { Star } from "lucide-react";
import { useLanguage, type Lang } from "@/contexts/LanguageContext";
import Seo from "@/components/Seo";
import Navbar from "@/components/Navbar";
import LocationSection from "@/components/LocationSection";
import ReservationSection from "@/components/ReservationSection";
import Footer from "@/components/Footer";
import { trackReservationClick, trackWhatsAppClick } from "@/lib/gtm";
import {
  usePrecomproUrl,
  refreshPrecomproHrefOnClick,
} from "@/lib/attribution";
import { GOOGLE } from "@/data/carnes";
import { CARTAS, RUTA_HUB, RUTA_BRUNCH } from "@/data/menuCartas";
import {
  OCASIONES,
  type FotoOcasion,
  type PaginaOcasionConfig,
} from "@/data/ocasiones";

const SITE = "https://sabinebistro.com";

const COMUN = {
  es: {
    google: `${GOOGLE.nota.es} en Google · ${GOOGLE.total} reseñas`,
    reservar: "Reservar mesa",
    verPlan: "Ver el plan",
    menu: "Ver el menú",
    inicio: "Inicio",
    fuente: "Reseña en Google",
    faqT: "Antes de venir",
    otrasT: "Otros planes en Sabine",
    brunch: "Brunch de los sábados",
  },
  en: {
    google: `${GOOGLE.nota.en} on Google · ${GOOGLE.total} reviews`,
    reservar: "Book a table",
    verPlan: "See the plan",
    menu: "See the menu",
    inicio: "Home",
    fuente: "Google review",
    faqT: "Before you come",
    otrasT: "More plans at Sabine",
    brunch: "Saturday brunch",
  },
};

const Foto = ({
  foto,
  lang,
  className = "",
  eager = false,
}: {
  foto: FotoOcasion;
  lang: Lang;
  className?: string;
  eager?: boolean;
}) => (
  <img
    src={`/ocasiones/${foto.src}.webp`}
    srcSet={`/ocasiones/${foto.src}-600.webp 600w, /ocasiones/${foto.src}.webp 900w`}
    sizes="(min-width: 768px) 45vw, 100vw"
    alt={foto.alt[lang]}
    loading={eager ? "eager" : "lazy"}
    {...(eager ? { fetchpriority: "high" } : {})}
    className={`object-cover ${className}`}
  />
);

const PaginaOcasion = ({ config }: { config: PaginaOcasionConfig }) => {
  const { pathname } = useLocation();
  const { lang: langContexto, setLang } = useLanguage();
  const lang: Lang = pathname.startsWith("/en") ? "en" : "es";
  useEffect(() => {
    if (langContexto !== lang) setLang(lang);
  }, [lang]); // eslint-disable-line react-hooks/exhaustive-deps

  const t = { ...COMUN[lang], ...config.textos[lang] };
  const url = SITE + config.ruta[lang];
  const inicio = lang === "es" ? "/" : "/en/";
  const precomproUrl = usePrecomproUrl();
  const whatsappUrl = config.whatsapp
    ? `https://wa.me/573183534907?text=${encodeURIComponent(config.whatsapp.mensaje)}`
    : null;

  const Reservar = () => (
    <a
      href={precomproUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e: MouseEvent<HTMLAnchorElement>) => {
        refreshPrecomproHrefOnClick(e);
        trackReservationClick(config.track);
      }}
      className="inline-block text-center font-body text-sm tracking-[0.15em] uppercase bg-primary text-primary-foreground hover:bg-primary/90 px-9 py-4 transition-colors duration-300"
    >
      {t.reservar}
    </a>
  );

  const Whatsapp = () =>
    whatsappUrl ? (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick(`${config.key}_eventos`)}
        className="inline-block text-center font-body text-sm tracking-[0.15em] uppercase border border-primary/60 text-foreground hover:border-primary hover:text-primary px-9 py-4 transition-colors duration-300"
      >
        {config.whatsapp!.texto[lang]}
      </a>
    ) : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Restaurant",
        name: "Sabine Bistró & Lounge",
        url,
        image: SITE + config.og,
        description: t.description,
        priceRange: "$$$",
        telephone: "+57 318 353 4907",
        acceptsReservations: true,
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
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: t.inicio,
            item: SITE + inicio,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: config.nombre[lang],
            item: url,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: t.faq.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };

  const h2 =
    "font-display text-3xl md:text-4xl font-light text-foreground/95 leading-tight";
  const carta = (k: string) => CARTAS.find((c) => c.key === k)!;
  const otras = [
    ...OCASIONES.filter((o) => o.key !== config.key).map((o) => ({
      to: o.ruta[lang],
      nombre: o.nombre[lang],
    })),
    { to: RUTA_BRUNCH[lang], nombre: t.brunch },
  ];

  return (
    <>
      <Seo
        lang={lang}
        title={t.title}
        description={t.description}
        canonical={url}
        ogImage={SITE + config.og}
        ogType="restaurant"
        jsonLd={jsonLd}
        alternates={{ es: SITE + config.ruta.es, en: SITE + config.ruta.en }}
      />
      <main>
        <Navbar ctaVariant="precompro" />

        <section className="relative isolate md:grid md:grid-cols-2 min-h-[100svh] md:min-h-[680px] md:h-[100svh] flex items-end">
          <div className="absolute inset-x-0 top-0 h-[64%] -z-10 md:relative md:h-full md:z-auto md:order-2 overflow-hidden">
            <Foto
              foto={config.hero}
              lang={lang}
              eager
              className="w-full h-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background from-5% via-background/60 via-30% to-transparent to-60% md:hidden" />
            <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-background/90 to-transparent" />
          </div>
          <div className="w-full px-6 pb-12 pt-32 md:px-12 lg:px-20 md:pb-0 md:pt-20 md:self-center">
            <nav
              aria-label="Breadcrumb"
              className="font-body text-[10px] tracking-[0.2em] uppercase text-foreground/60 mb-5"
            >
              <Link
                to={inicio}
                className="hover:text-primary transition-colors"
              >
                {t.inicio}
              </Link>
              <span className="mx-2 text-primary/60">›</span>
              <span className="text-foreground/85">{config.nombre[lang]}</span>
            </nav>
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
              <Reservar />
              {whatsappUrl ? (
                <Whatsapp />
              ) : (
                <a
                  href="#plan"
                  className="text-center font-body text-sm text-foreground/85 underline underline-offset-8 decoration-primary/60 hover:text-primary transition-colors"
                >
                  {t.verPlan}
                </a>
              )}
            </div>
          </div>
        </section>

        <section
          id="plan"
          className="bg-background py-16 md:py-28 px-6 md:px-12 scroll-mt-16"
        >
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 md:gap-16 items-start">
            <div>
              <h2 className={h2}>{t.planT}</h2>
              <p className="font-elegant text-lg text-foreground/70 mt-4">
                {t.planIntro}
              </p>
              {config.agenda && (
                <ul className="mt-8 border-t border-border/60">
                  {config.agenda.map((a) => (
                    <li
                      key={a.dia.es}
                      className="flex justify-between gap-4 py-4 border-b border-border/60"
                    >
                      <span className="font-display text-xl text-foreground/95">
                        {a.dia[lang]}
                      </span>
                      <span className="font-body text-sm tracking-[0.1em] uppercase text-primary self-center">
                        {a.plan[lang]}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              <dl className="mt-8 grid sm:grid-cols-2 gap-x-8 gap-y-7">
                {t.puntos.map(([titulo, texto]) => (
                  <div key={titulo} className="border-t border-primary/50 pt-4">
                    <dt className="font-display text-xl text-foreground/95">
                      {titulo}
                    </dt>
                    <dd className="font-elegant text-base text-foreground/70 leading-relaxed mt-2">
                      {texto}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-1 gap-3 md:gap-6 md:sticky md:top-28">
              {config.fotos.map((f) => (
                <Foto
                  key={f.src}
                  foto={f}
                  lang={lang}
                  className="w-full h-60 sm:h-80 md:h-[340px]"
                />
              ))}
            </div>
          </div>
        </section>

        <section
          id="que-pedir"
          className="bg-dark-gradient py-16 md:py-24 px-6 md:px-12"
        >
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 className={h2}>{t.pedirT}</h2>
                <p className="font-elegant text-lg text-foreground/70 mt-4">
                  {t.pedirIntro}
                </p>
              </div>
              <Link
                to={RUTA_HUB[lang]}
                className="shrink-0 font-body text-xs tracking-[0.25em] uppercase text-foreground/80 hover:text-primary border-b border-primary/40 pb-1 self-start sm:self-end transition-colors"
              >
                {t.menu}
              </Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-10">
              {config.platos.map((p) => {
                const c = carta(p.carta);
                return (
                  <Link key={p.src} to={c.ruta[lang]} className="group">
                    <div className="overflow-hidden aspect-[4/5] bg-foreground/5">
                      <img
                        src={p.src}
                        srcSet={
                          p.chica ? `${p.chica} 600w, ${p.src} 900w` : undefined
                        }
                        sizes="(min-width: 1024px) 270px, 45vw"
                        alt={p.alt[lang]}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <span className="block mt-3 text-[9px] md:text-[10px] tracking-[0.2em] uppercase text-primary font-body">
                      {c.nombre[lang]}
                    </span>
                    <span className="block mt-1 font-display text-lg md:text-xl text-foreground group-hover:text-primary transition-colors">
                      {p.nombre[lang]}
                    </span>
                  </Link>
                );
              })}
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-5 mt-12">
              <Reservar />
              <Whatsapp />
            </div>
          </div>
        </section>

        <section
          id="resenas"
          className="bg-background py-16 md:py-24 px-6 md:px-12"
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
          className="bg-dark-gradient py-16 md:py-24 px-6 md:px-12"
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

        <section
          id="otros-planes"
          className="bg-background py-14 md:py-20 px-6 md:px-12"
        >
          <div className="max-w-6xl mx-auto">
            <h2 className="font-display text-2xl md:text-3xl font-light text-foreground/95">
              {t.otrasT}
            </h2>
            <ul className="mt-6 grid sm:grid-cols-3 border-t border-border/60">
              {otras.map((o) => (
                <li
                  key={o.to}
                  className="border-b sm:border-b-0 sm:border-r last:border-r-0 border-border/60"
                >
                  <Link
                    to={o.to}
                    className="flex justify-between items-center gap-4 py-5 sm:px-6 first:sm:pl-0 font-display text-xl text-foreground/90 hover:text-primary transition-colors"
                  >
                    {o.nombre}
                    <span aria-hidden="true" className="text-primary">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <LocationSection />
        <ReservationSection />
        <Footer />
      </main>
    </>
  );
};

export default PaginaOcasion;
