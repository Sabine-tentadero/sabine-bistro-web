import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { ROMANTICA, CUMPLEANOS, MUSICA_EN_VIVO } from "@/data/ocasiones";
import { RUTA_BRUNCH } from "@/data/menuCartas";
import terraceImg from "@/assets/ocasion-cena-romantica.jpg";
import brunchImg from "@/assets/ocasion-brunch.jpg";
import type { Lang } from "@/contexts/LanguageContext";

// Cada tarjeta lleva a la página de su ocasión (22-dic-2026).
const occasions: { key: string; img: string; ruta: Record<Lang, string> }[] = [
  { key: "romantic", img: terraceImg, ruta: ROMANTICA.ruta },
  { key: "events", img: "/ocasiones/cumpleanos-celebracion-sabine-600.webp", ruta: CUMPLEANOS.ruta },
  { key: "music", img: "/ocasiones/musica-en-vivo-sabine-600.webp", ruta: MUSICA_EN_VIVO.ruta },
  { key: "brunch", img: brunchImg, ruta: RUTA_BRUNCH },
];

const OccasionsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const { t, lang } = useLanguage();

  const ctaClass =
    "inline-block font-body text-[10px] tracking-[0.3em] uppercase text-primary/90 hover:text-primary border-b border-primary/40 hover:border-primary pb-1 transition-colors duration-500";

  return (
    <section id="ocasiones" className="section-padding bg-background" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="font-body text-xs tracking-[0.4em] uppercase text-primary mb-4"
          >
            {t("occ.kicker")}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="font-display text-3xl md:text-5xl italic font-light"
          >
            {t("occ.title")}
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.4 }}
            className="gold-divider mt-6"
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {occasions.map((o, i) => (
            <motion.article
              key={o.key}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.12 }}
              className="group bg-card/40 border border-border/60 overflow-hidden text-center flex flex-col"
            >
              <div className="h-56 overflow-hidden">
                <Link to={o.ruta[lang]} tabIndex={-1} aria-hidden="true">
                  <img
                    src={o.img}
                    alt={t(`occ.${o.key}.title`)}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-display text-xl md:text-2xl italic text-foreground/90 mb-3">
                  {t(`occ.${o.key}.title`)}
                </h3>
                <p className="font-elegant text-sm md:text-base text-foreground/60 leading-relaxed mb-5">
                  {t(`occ.${o.key}.desc`)}
                </p>
                <Link
                  to={o.ruta[lang]}
                  className={`${ctaClass} mt-auto self-center`}
                >
                  {t(`occ.${o.key}.cta`)}
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OccasionsSection;
