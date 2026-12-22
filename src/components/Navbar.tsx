import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import logoGold from "@/assets/logo-gold-transparent.png";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLanguage } from "@/contexts/LanguageContext";
import { trackReservationClick, trackWhatsAppClick, type WhatsAppLocation } from "@/lib/gtm";
import { usePrecomproUrl, refreshPrecomproHrefOnClick } from "@/lib/attribution";
import { NEW_LIGHT } from "@/data/newLight";
import { CARTAS, RUTA_HUB } from "@/data/menuCartas";
import { newLightWhatsAppHref, trackNewLightClick, useNewLightPhase } from "./NewLightShowcase";

type CtaVariant = "precompro" | "brunch" | "contacto" | "newlight";

interface NavbarProps {
  ctaVariant?: CtaVariant;
}

const WHATSAPP_BRUNCH =
  "https://wa.me/573183534907?text=Hola%2C+vengo+de+la+pagina+de+brunch+de+sabinebistro.com+y+me+gustaria+reservar+brunch+en+Sabine";

const WHATSAPP_CONTACTO =
  "https://wa.me/573183534907?text=Hola%2C+vengo+de+la+pagina+de+contacto+de+sabinebistro.com+y+me+gustaria+hacer+una+reserva";

const Navbar = ({ ctaVariant = "precompro" }: NavbarProps) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t, lang } = useLanguage();
  const location = useLocation();
  const precomproUrl = usePrecomproUrl();
  const nlPhase = useNewLightPhase();
  const showNewLight = nlPhase !== "over";
  const nlRuta = NEW_LIGHT.rutas[lang];
  const onNewLightPage = location.pathname === NEW_LIGHT.rutas.es || location.pathname === NEW_LIGHT.rutas.en;
  const nlButtonClass = `whitespace-nowrap font-body tracking-[0.25em] uppercase bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-300 ${
    onNewLightPage ? "ring-1 ring-primary ring-offset-2 ring-offset-background" : ""
  }`;

  // "Menú" abre un desplegable con las cartas (como en la web de NIA) y su enlace lleva a la página de entrada /menu.
  const menuChildren = CARTAS.map((c) => ({ key: c.key, label: c.nombre[lang], href: c.ruta[lang] }));
  const navLinks: { label: string; href: string; children?: typeof menuChildren; activeOn?: string[] }[] = [
    { label: t("nav.home"), href: lang === "en" ? "/en/" : "/" },
    {
      label: t("nav.menu"),
      href: RUTA_HUB[lang],
      children: menuChildren,
      // Brunch tiene su propio enlace arriba: en /brunch se marca ese, no "Menú".
      activeOn: menuChildren.filter((c) => c.key !== "brunch").map((c) => c.href),
    },
    { label: t("nav.brunch"), href: lang === "en" ? "/en/brunch" : "/brunch" },
    { label: t("nav.contact"), href: "/contacto" },
  ];
  const esActivo = (link: (typeof navLinks)[number]) =>
    location.pathname === link.href || (link.activeOn?.includes(location.pathname) ?? false);

  const ctaConfig = {
    precompro: {
      label: t("nav.reserve"),
      href: precomproUrl,
      onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
        refreshPrecomproHrefOnClick(e);
        trackReservationClick("navbar_cta");
      },
    },
    brunch: {
      label: t("nav.reserve_brunch"),
      href: WHATSAPP_BRUNCH,
      onClick: (_e: React.MouseEvent<HTMLAnchorElement>) => trackWhatsAppClick("brunch_hero_cta"),
    },
    newlight: {
      label: t("nav.reserve_whatsapp"),
      href: newLightWhatsAppHref(lang, "navbar"),
      onClick: (e: React.MouseEvent<HTMLAnchorElement>) => trackNewLightClick("navbar", nlPhase, e, lang),
    },
    contacto: {
      label: t("nav.reserve_whatsapp"),
      href: WHATSAPP_CONTACTO,
      onClick: (_e: React.MouseEvent<HTMLAnchorElement>) => trackWhatsAppClick("contact_reservation_cta"),
    },
  };

  const cta = ctaConfig[ctaVariant];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled ? "bg-background/95 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-20">
        <Link to={lang === "en" ? "/en/" : "/"} aria-label="Sabine Bistro & Lounge">
          <img src={logoGold} alt="Sabine" className="h-10 md:h-14 w-auto" />
        </Link>

        {/* Desktop */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => {
            const isActive = esActivo(link);
            const clase = `font-body text-[10px] tracking-[0.2em] uppercase transition-colors duration-500 ${
              isActive ? "text-primary" : "text-foreground/50 hover:text-foreground"
            }`;
            if (!link.children) {
              return (
                <Link key={link.href} to={link.href} className={clase}>
                  {link.label}
                </Link>
              );
            }
            return (
              <div key={link.href} className="relative group flex items-center">
                <Link to={link.href} className={`${clase} inline-flex items-center gap-1`} aria-haspopup="true">
                  {link.label}
                  <ChevronDown size={11} aria-hidden="true" className="transition-transform duration-300 group-hover:rotate-180" />
                </Link>
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-5 invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-all duration-300">
                  <ul className="min-w-[210px] bg-background/95 backdrop-blur-md border border-border/40 py-3">
                    {link.children.map((c) => (
                      <li key={c.href}>
                        <Link
                          to={c.href}
                          aria-current={location.pathname === c.href ? "page" : undefined}
                          className={`block px-6 py-2.5 whitespace-nowrap font-body text-[10px] tracking-[0.2em] uppercase transition-colors ${
                            location.pathname === c.href ? "text-primary" : "text-foreground/60 hover:text-primary"
                          }`}
                        >
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
          {showNewLight && (
            <Link to={nlRuta} className={`${nlButtonClass} text-[10px] px-5 py-2.5`}>
              New Light · 31.12
            </Link>
          )}
          <a
            href={cta.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={cta.onClick}
            className="font-body text-[10px] tracking-[0.25em] uppercase px-6 py-2.5 border border-foreground/20 text-foreground/60 hover:border-primary hover:text-primary transition-all duration-500"
          >
            {cta.label}
          </a>
          <LanguageSwitcher />
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-3 lg:hidden">
          {showNewLight && (
            <Link to={nlRuta} className={`${nlButtonClass} whitespace-nowrap !tracking-[0.15em] text-[9px] px-3 py-2`}>
              New Light
            </Link>
          )}
          <LanguageSwitcher />
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-foreground/60"
            aria-label="Menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-background/98 backdrop-blur-md overflow-hidden"
          >
            <div className="flex flex-col items-center py-10 gap-6">
              {navLinks.map((link) => {
                const isActive = esActivo(link);
                return (
                  <div key={link.href} className="flex flex-col items-center gap-3">
                    <Link
                      to={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`font-body text-[11px] tracking-[0.2em] uppercase transition-colors ${
                        isActive ? "text-primary" : "text-foreground/50 hover:text-foreground"
                      }`}
                    >
                      {link.label}
                    </Link>
                    {link.children && (
                      <ul className="flex flex-col items-center gap-3">
                        {link.children.map((c) => (
                          <li key={c.href}>
                            <Link
                              to={c.href}
                              onClick={() => setMobileOpen(false)}
                              className={`font-body text-[10px] tracking-[0.2em] uppercase transition-colors ${
                                location.pathname === c.href ? "text-primary" : "text-foreground/40 hover:text-foreground"
                              }`}
                            >
                              — {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
              <a
                href={cta.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  cta.onClick(e);
                  setMobileOpen(false);
                }}
                className="font-body text-[10px] tracking-[0.25em] uppercase px-6 py-2.5 border border-foreground/20 text-foreground/60 hover:border-primary hover:text-primary transition-all duration-500 mt-2"
              >
                {cta.label}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
export type { CtaVariant };
