import { useLocation, useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { RUTA_MENU } from "@/lib/carta";
import { RUTA_CARNES } from "@/data/carnes";
import { NEW_LIGHT } from "@/data/newLight";
import { CARTAS, RUTA_HUB } from "@/data/menuCartas";
import { OCASIONES } from "@/data/ocasiones";

interface Props {
  className?: string;
}

const LanguageSwitcher = ({ className = "" }: Props) => {
  const { lang, setLang } = useLanguage();
  const isEn = lang === "en";

  const { pathname } = useLocation();
  const navigate = useNavigate();

  const toggle = () => {
    const nuevo = isEn ? "es" : "en";
    setLang(nuevo);
    // El inicio tiene una URL por idioma (/ · /en/).
    if (pathname === "/" || pathname === "/en" || pathname === "/en/") navigate(nuevo === "en" ? "/en/" : "/");
    // Igual el brunch (/brunch · /en/brunch).
    if (pathname === "/brunch" || pathname === "/en/brunch") navigate(nuevo === "en" ? "/en/brunch" : "/brunch");
    // La página de entrada del menú (/menu · /en/menu).
    if (pathname === RUTA_HUB.es || pathname === RUTA_HUB.en) navigate(RUTA_HUB[nuevo]);
    // La carta completa tiene una URL por idioma (/menu/carta · /en/menu/full-menu): el selector lleva a la otra.
    if (pathname === RUTA_MENU.es || pathname === RUTA_MENU.en) navigate(RUTA_MENU[nuevo]);
    // Igual las carnes (/carnes · /en/steakhouse).
    if (pathname === RUTA_CARNES.es || pathname === RUTA_CARNES.en) navigate(RUTA_CARNES[nuevo]);
    // Las demás cartas del menú (mariscos, hamburguesas…): cada una tiene su par de URLs en menuCartas.ts.
    for (const c of CARTAS) if (pathname === c.ruta.es || pathname === c.ruta.en) navigate(c.ruta[nuevo]);
    // Las páginas por ocasión (cena romántica, cumpleaños, música en vivo).
    for (const o of OCASIONES) if (pathname === o.ruta.es || pathname === o.ruta.en) navigate(o.ruta[nuevo]);
    // Igual con la página de NEW LIGHT (/new-light · /en/new-light).
    if (pathname === NEW_LIGHT.rutas.es || pathname === NEW_LIGHT.rutas.en) navigate(NEW_LIGHT.rutas[nuevo]);
  };

  return (
    <button
      onClick={toggle}
      aria-label="Cambiar idioma / Change language"
      className={`relative inline-flex items-center h-7 w-[68px] rounded-full border border-foreground/20 hover:border-primary/60 transition-colors duration-500 font-body text-[10px] tracking-[0.2em] uppercase ${className}`}
    >
      <span
        className={`absolute top-1/2 -translate-y-1/2 h-5 w-8 rounded-full bg-primary/80 transition-transform duration-300 ${
          isEn ? "translate-x-[30px]" : "translate-x-[2px]"
        }`}
      />
      <span
        className={`relative z-10 flex-1 text-center transition-colors duration-300 ${
          !isEn ? "text-background" : "text-foreground/50"
        }`}
      >
        ES
      </span>
      <span
        className={`relative z-10 flex-1 text-center transition-colors duration-300 ${
          isEn ? "text-background" : "text-foreground/50"
        }`}
      >
        EN
      </span>
    </button>
  );
};

export default LanguageSwitcher;
