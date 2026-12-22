import { useEffect, type ReactNode } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Index from "./pages/Index";
import Brunch from "./pages/Brunch";
import Menu from "./pages/Menu";
import MenuHub from "./pages/MenuHub";
import PaginaCategoria from "./components/PaginaCategoria";
import PaginaOcasion from "@/components/PaginaOcasion";
import { ROMANTICA, CUMPLEANOS, MUSICA_EN_VIVO } from "@/data/ocasiones";
import { MARISCOS } from "./data/mariscos";
import { HAMBURGUESAS_PAGINA } from "./data/hamburguesas";
import Carnes from "./pages/Carnes";
import Contacto from "./pages/Contacto";
import PoliticaDatos from "./pages/PoliticaDatos";
import NewLight from "./pages/NewLight";
import NewLightMiMenu from "./pages/NewLightMiMenu";
import NotFound from "./pages/NotFound";
import { LanguageProvider } from "./contexts/LanguageContext";
import { captureAttribution } from "./lib/attribution";

const queryClient = new QueryClient();

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    // Re-captura por si el usuario navega interno con params UTM
    captureAttribution();
  }, [pathname]);

  return null;
};

const AttributionInit = () => {
  useEffect(() => {
    captureAttribution();
  }, []);
  return null;
};

/** Proveedores comunes. El navegador y el prerender (entry-server.tsx) arman el mismo árbol. */
export const Providers = ({ children, initialLang }: { children: ReactNode; initialLang?: "es" | "en" }) => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider initialLang={initialLang}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        {children}
      </TooltipProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export const AppRoutes = () => (
  <>
    <AttributionInit />
    <ScrollToTop />
    <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/en" element={<Index />} />
            <Route path="/menu" element={<MenuHub />} />
            <Route path="/en/menu" element={<MenuHub />} />
            <Route path="/menu/carta" element={<Menu />} />
            <Route path="/en/menu/full-menu" element={<Menu />} />
            <Route path="/brunch" element={<Brunch />} />
            <Route path="/en/brunch" element={<Brunch />} />
            <Route path="/carnes" element={<Carnes />} />
            <Route path="/en/steakhouse" element={<Carnes />} />
            <Route path="/mariscos" element={<PaginaCategoria config={MARISCOS} />} />
            <Route path="/en/seafood" element={<PaginaCategoria config={MARISCOS} />} />
            <Route path="/hamburguesas" element={<PaginaCategoria config={HAMBURGUESAS_PAGINA} />} />
            <Route path="/en/burgers" element={<PaginaCategoria config={HAMBURGUESAS_PAGINA} />} />
            <Route path="/cena-romantica" element={<PaginaOcasion config={ROMANTICA} />} />
            <Route path="/en/romantic-dinner" element={<PaginaOcasion config={ROMANTICA} />} />
            <Route path="/cumpleanos" element={<PaginaOcasion config={CUMPLEANOS} />} />
            <Route path="/en/birthday-celebrations" element={<PaginaOcasion config={CUMPLEANOS} />} />
            <Route path="/musica-en-vivo" element={<PaginaOcasion config={MUSICA_EN_VIVO} />} />
            <Route path="/en/live-music" element={<PaginaOcasion config={MUSICA_EN_VIVO} />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="/politica-de-datos" element={<PoliticaDatos />} />
            <Route path="/new-light" element={<NewLight />} />
            <Route path="/en/new-light" element={<NewLight />} />
            <Route path="/new-light/mi-menu" element={<NewLightMiMenu />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
    </Routes>
  </>
);

const App = () => (
  <Providers>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </Providers>
);

export default App;
