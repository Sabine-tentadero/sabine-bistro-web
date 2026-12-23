// Navegación de las cartas (22-dic-2026, como en la web de NIA). Va debajo de la portada de cada carta:
// 1. Migas de pan: Inicio › Menú › carta actual (su BreadcrumbList va en src/lib/schema.ts).
// 2. Pestañas: pasar de una carta a otra sin volver a la página de entrada.
import { Link } from "react-router-dom";
import type { Lang } from "@/contexts/LanguageContext";
import { CARTAS, RUTA_HUB, type CartaKey } from "@/data/menuCartas";

interface Props {
  lang: Lang;
  actual: CartaKey;
}

const MenuNav = ({ lang, actual }: Props) => {
  const es = lang === "es";
  const inicio = es ? "/" : "/en/";
  const carta = CARTAS.find((c) => c.key === actual)!;
  const menu = es ? "Menú" : "Menu";

  return (
    <div className="bg-background border-b border-border/30">
      <div className="max-w-6xl mx-auto px-6 md:px-12 pt-6 pb-0 flex flex-col gap-4">
        <nav aria-label={es ? "Migas de pan" : "Breadcrumb"}>
          <ol className="flex flex-wrap items-center gap-2 font-body text-[11px] tracking-[0.2em] uppercase text-foreground/50">
            <li>
              <Link to={inicio} className="hover:text-primary transition-colors">
                {es ? "Inicio" : "Home"}
              </Link>
            </li>
            <li aria-hidden="true">›</li>
            <li>
              <Link to={RUTA_HUB[lang]} className="hover:text-primary transition-colors">
                {menu}
              </Link>
            </li>
            <li aria-hidden="true">›</li>
            <li aria-current="page" className="text-foreground/80">
              {carta.nombre[lang]}
            </li>
          </ol>
        </nav>
        <nav aria-label={es ? "Cartas del menú" : "Menu categories"} className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex gap-8 whitespace-nowrap">
            {CARTAS.map((c) => (
              <Link
                key={c.key}
                to={c.ruta[lang]}
                aria-current={c.key === actual ? "page" : undefined}
                className={`pb-3 border-b-2 font-body text-xs tracking-[0.2em] uppercase transition-colors ${
                  c.key === actual
                    ? "border-primary text-primary"
                    : "border-transparent text-foreground/60 hover:text-foreground"
                }`}
              >
                {c.nombre[lang]}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </div>
  );
};

export default MenuNav;
