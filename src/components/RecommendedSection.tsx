import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { trackReservationClick } from "@/lib/gtm";
import { usePrecomproUrl, refreshPrecomproHrefOnClick } from "@/lib/attribution";

// Bloque para quien busca "mejores restaurantes en Cartagena" / "best restaurants in Cartagena" (anuncios de Google Ads
// que llegan al inicio). Solo datos comprobables: calificación de Google y nominación a Premios La Barra 2026.
const PUNTOS = ["meat", "bar", "music", "place", "reviews"];

const RecommendedSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const { t, lang } = useLanguage();
  const precomproUrl = usePrecomproUrl();

  return (
    <section id="recomendado" className="section-padding bg-dark-gradient" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10 md:mb-12">
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="font-body text-xs tracking-[0.4em] uppercase text-primary mb-4"
          >
            {t("rec.kicker")}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="font-display text-3xl md:text-5xl italic font-light"
          >
            {t("rec.title")}
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.4 }}
            className="gold-divider mt-6"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
            className="font-elegant text-base md:text-lg text-foreground/70 leading-relaxed mt-6 max-w-2xl mx-auto"
          >
            {t("rec.intro")}
          </motion.p>
        </div>

        <ul className="divide-y divide-border/60 border-y border-border/60">
          {PUNTOS.map((k, i) => (
            <motion.li
              key={k}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.08 }}
              className="py-5 md:py-6 grid md:grid-cols-[14rem_1fr] gap-1 md:gap-8 items-baseline"
            >
              <h3 className="font-display text-xl md:text-2xl italic text-foreground/90">{t(`rec.${k}.title`)}</h3>
              <p className="font-elegant text-sm md:text-base text-foreground/65 leading-relaxed">{t(`rec.${k}.desc`)}</p>
            </motion.li>
          ))}
        </ul>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mt-10">
          <a
            href={precomproUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              refreshPrecomproHrefOnClick(e);
              trackReservationClick("recommended_cta");
            }}
            className="font-body text-[11px] tracking-[0.3em] uppercase bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 transition-colors duration-300"
          >
            {t("rec.cta.reserve")}
          </a>
          <Link
            to={lang === "en" ? "/en/menu" : "/menu"}
            className="font-body text-[11px] tracking-[0.3em] uppercase text-primary/90 hover:text-primary border-b border-primary/40 hover:border-primary pb-1 transition-colors duration-500"
          >
            {t("rec.cta.menu")}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default RecommendedSection;
