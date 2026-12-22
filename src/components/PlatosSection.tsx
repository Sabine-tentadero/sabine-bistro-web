import { useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { CARTAS, RUTA_HUB, type CartaKey } from "@/data/menuCartas";
import { PLATOS } from "@/data/platos";

// Carrusel de platos del inicio, justo después del hero: que el inicio dé hambre
// y enlace cada carta (steak house, mariscos, hamburguesas, brunch).
const TEXTOS = {
  es: {
    kicker: "De nuestra cocina",
    titulo: "Lo que vas a querer pedir",
    verMenu: "Ver el menú",
    anterior: "Platos anteriores",
    siguiente: "Más platos",
  },
  en: {
    kicker: "From our kitchen",
    titulo: "What you'll want to order",
    verMenu: "See the menu",
    anterior: "Previous dishes",
    siguiente: "More dishes",
  },
};

const PlatosSection = () => {
  const { lang } = useLanguage();
  const t = TEXTOS[lang];
  const pista = useRef<HTMLDivElement>(null);
  const mover = (dir: 1 | -1) =>
    pista.current?.scrollBy({
      left: dir * pista.current.clientWidth * 0.8,
      behavior: "smooth",
    });
  const carta = (k: CartaKey) => CARTAS.find((c) => c.key === k)!;

  return (
    <section
      id="platos"
      className="bg-background py-16 md:py-24 overflow-hidden"
      aria-labelledby="platos-titulo"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-end justify-between gap-6 mb-8 md:mb-10">
        <div>
          <p className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-primary/80 font-body mb-3">
            {t.kicker}
          </p>
          <h2
            id="platos-titulo"
            className="font-display text-3xl sm:text-4xl md:text-5xl font-light text-foreground"
          >
            {t.titulo}
          </h2>
        </div>
        <div className="flex items-center gap-4 shrink-0">
          <Link
            to={RUTA_HUB[lang]}
            className="text-[10px] md:text-xs tracking-[0.25em] uppercase text-foreground/80 hover:text-primary border-b border-primary/40 pb-1 transition-colors"
          >
            {t.verMenu}
          </Link>
          <div className="hidden md:flex gap-2">
            <button
              type="button"
              onClick={() => mover(-1)}
              aria-label={t.anterior}
              className="w-10 h-10 border border-foreground/20 hover:border-primary hover:text-primary flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => mover(1)}
              aria-label={t.siguiente}
              className="w-10 h-10 border border-foreground/20 hover:border-primary hover:text-primary flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="md:max-w-7xl md:mx-auto md:px-12">
        <div
          ref={pista}
          className="flex gap-4 md:gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth px-6 scroll-px-6 md:px-0 md:scroll-px-0 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {PLATOS.map((p) => {
            const c = carta(p.carta);
            return (
              <Link
                key={p.src}
                to={c.ruta[lang]}
                className="group snap-start shrink-0 w-[72vw] sm:w-[300px] md:w-[calc((100%-2.5rem)/3)] lg:w-[calc((100%-3.75rem)/4)]"
              >
                <div className="overflow-hidden aspect-[4/5] bg-foreground/5">
                  <img
                    src={p.src}
                    srcSet={
                      p.chica ? `${p.chica} 600w, ${p.src} 900w` : undefined
                    }
                    sizes="(min-width: 1024px) 290px, (min-width: 768px) 30vw, (min-width: 640px) 300px, 72vw"
                    alt={p.alt[lang]}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-3">
                  <span className="block text-[9px] md:text-[10px] tracking-[0.2em] uppercase text-primary font-body mb-1">
                    {c.nombre[lang]}
                  </span>
                  <span className="block font-display text-lg md:text-xl text-foreground group-hover:text-primary transition-colors">
                    {p.nombre[lang]}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PlatosSection;
