import { useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage, type Lang } from "@/contexts/LanguageContext";
import { CARTAS, RUTA_HUB, type CartaKey } from "@/data/menuCartas";

// Carrusel de platos del inicio, justo después del hero: que el inicio dé hambre
// y enlace cada carta (steak house, mariscos, hamburguesas, brunch).
// Fotos reales de Sabine; `chica` = versión de 600 px si existe.
type Plato = {
  carta: CartaKey;
  src: string;
  chica?: string;
  nombre: Record<Lang, string>;
  alt: Record<Lang, string>;
};

const PLATOS: Plato[] = [
  {
    carta: "carnes",
    src: "/carnes/ny-steak-sabine-cartagena.webp",
    chica: "/carnes/ny-steak-sabine-cartagena-600.webp",
    nombre: { es: "NY steak a la parrilla", en: "Grilled NY strip" },
    alt: {
      es: "NY steak a la parrilla con ensalada verde y ajo rostizado en Sabine",
      en: "Grilled NY strip with green salad and roasted garlic at Sabine",
    },
  },
  {
    carta: "mariscos",
    src: "/mariscos/langostinos-a-la-parrilla-sabine-cartagena.webp",
    chica: "/mariscos/langostinos-a-la-parrilla-sabine-cartagena-600.webp",
    nombre: { es: "Langostinos a la parrilla", en: "Grilled jumbo prawns" },
    alt: {
      es: "Langostinos jumbo a la parrilla sobre las brasas en Sabine, Cartagena",
      en: "Jumbo prawns on the grill at Sabine, Cartagena",
    },
  },
  {
    carta: "hamburguesas",
    src: "/hamburguesas/hamburguesa-angus-sabine-cartagena.webp",
    chica: "/hamburguesas/hamburguesa-angus-sabine-cartagena-600.webp",
    nombre: { es: "Cheeseburger Angus", en: "Angus cheeseburger" },
    alt: {
      es: "Hamburguesa Angus con queso cheddar en Sabine, Cartagena",
      en: "Angus cheeseburger at Sabine, Cartagena",
    },
  },
  {
    carta: "carnes",
    src: "/carnes/costillas-ahumadas-sabine-cartagena.webp",
    chica: "/carnes/costillas-ahumadas-sabine-cartagena-600.webp",
    nombre: { es: "Costillas ahumadas", en: "Smoked ribs" },
    alt: {
      es: "Costillas ahumadas con BBQ de la casa en Sabine",
      en: "Smoked ribs with house BBQ sauce at Sabine",
    },
  },
  {
    carta: "mariscos",
    src: "/mariscos/fettuccine-de-langostinos-sabine.webp",
    chica: "/mariscos/fettuccine-de-langostinos-sabine-600.webp",
    nombre: { es: "Fettuccine de langostinos", en: "Prawn fettuccine" },
    alt: {
      es: "Fettuccine cremoso de langostinos en Sabine",
      en: "Creamy prawn fettuccine at Sabine",
    },
  },
  {
    carta: "carnes",
    src: "/carnes/picanha-angus-sabine-cartagena.webp",
    chica: "/carnes/picanha-angus-sabine-cartagena-600.webp",
    nombre: { es: "Picanha Angus", en: "Angus picanha" },
    alt: {
      es: "Picanha Angus en tajadas con ensalada verde en Sabine",
      en: "Sliced Angus picanha with green salad at Sabine",
    },
  },
  {
    carta: "mariscos",
    src: "/mariscos/salmon-al-sarten-sabine-cartagena.webp",
    chica: "/mariscos/salmon-al-sarten-sabine-cartagena-600.webp",
    nombre: { es: "Salmón al sartén", en: "Pan-seared salmon" },
    alt: {
      es: "Filete de salmón al sartén con espinaca en Sabine",
      en: "Pan-seared salmon fillet with spinach at Sabine",
    },
  },
  {
    carta: "hamburguesas",
    src: "/hamburguesas/sandwich-de-carne-ahumada-sabine.webp",
    chica: "/hamburguesas/sandwich-de-carne-ahumada-sabine-600.webp",
    nombre: { es: "Sándwich de carne ahumada", en: "Smoked meat sandwich" },
    alt: {
      es: "Sándwich de carne ahumada con repollo en Sabine",
      en: "Smoked meat sandwich with slaw at Sabine",
    },
  },
  {
    carta: "mariscos",
    src: "/mariscos/tartar-de-atun-sabine.webp",
    chica: "/mariscos/tartar-de-atun-sabine-600.webp",
    nombre: { es: "Tartar de atún", en: "Tuna tartare" },
    alt: {
      es: "Tartar de atún con tostadas en Sabine",
      en: "Tuna tartare with toast at Sabine",
    },
  },
  {
    carta: "brunch",
    src: "/brunch-buffet-sabine-800.webp",
    nombre: { es: "Brunch del sábado", en: "Saturday brunch" },
    alt: {
      es: "Buffet del brunch de Sabine con pizzas de masa madre, mini hamburguesas, pan y postres",
      en: "Sabine brunch buffet with sourdough pizzas, sliders, bread and desserts",
    },
  },
];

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
