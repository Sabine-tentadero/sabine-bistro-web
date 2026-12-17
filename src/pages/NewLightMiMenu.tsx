import { useEffect, useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { AMENIDAD, MENU_NL, TIEMPOS, type Tiempo } from "@/data/newLightMenu";
import { NEW_LIGHT } from "@/data/newLight";
import logoGold from "@/assets/logo-gold-transparent.png";

type Comensal = { nombre: string; alergias: string; infantil?: boolean } & Record<Tiempo, string>;

type Datos = {
  reserva: string;
  personas: number;
  comentarios: string;
  comensales: Comensal[];
  respondio: boolean;
  abierto: boolean;
  cierre: string;
};

const TXT = {
  es: {
    title: "Tu menú de NEW LIGHT · Sabine",
    eyebrow: "31 · 12 · 26 · Terraza del Ruedo · C.C. La Serrezuela",
    hello: "Hola",
    intro: (n: number) =>
      n === 1
        ? "Elige tu menú para la cena de fin de año: un canapé, una entrada, un plato fuerte y un postre."
        : `Elige el menú de cada una de las ${n} personas de tu mesa: un canapé, una entrada, un plato fuerte y un postre por persona.`,
    deadline: (f: string) => `Puedes elegir y cambiar tu menú con este mismo enlace hasta el ${f}.`,
    amenity: "Para la mesa (incluido)",
    veg: "Vegetariano",
    tiempos: { canape: "Canapé", entrada: "Entrada", fuerte: "Plato fuerte", postre: "Postre" } as Record<Tiempo, string>,
    guest: "Persona",
    name: "Nombre",
    namePh: "Nombre de quien come este menú",
    kids: "Menú infantil (niños)",
    kidsNote: "La cocina prepara un menú especial para niños. Si tiene alguna alergia o algo que no coma, escríbelo abajo.",
    allergies: "Alergias o restricciones",
    allergiesPh: "Opcional. Ej.: alergia a los frutos secos",
    comments: "Comentarios para la cocina",
    commentsPh: "Opcional",
    progress: (a: number, b: number) => `${a} de ${b} menús completos`,
    save: "Guardar mi menú",
    update: "Actualizar mi menú",
    saving: "Guardando…",
    missing: "Falta elegir algún plato o un nombre. Revisa lo marcado en rojo.",
    saved: "¡Listo! Tu menú quedó guardado.",
    savedHint: (f: string) => `Si quieres cambiar algo, vuelve a este enlace antes del ${f}.`,
    already: "Ya recibimos tu menú. Puedes revisarlo y cambiarlo aquí.",
    closed: "La elección de menú ya cerró. Esto es lo que quedó registrado.",
    closedHelp: "Si necesitas un cambio, escríbenos al",
    loading: "Cargando tu reserva…",
    invalid: "No encontramos tu reserva con este enlace.",
    invalidHelp: "Escríbenos por WhatsApp y te ayudamos:",
    error: "No pudimos guardar tu menú. Intenta de nuevo en un momento o escríbenos al",
  },
  en: {
    title: "Your NEW LIGHT menu · Sabine",
    eyebrow: "31 · 12 · 26 · Terraza del Ruedo · La Serrezuela",
    hello: "Hello",
    intro: (n: number) =>
      n === 1
        ? "Choose your New Year's Eve dinner: one canapé, one starter, one main course and one dessert."
        : `Choose the menu for each of the ${n} guests at your table: one canapé, one starter, one main course and one dessert per guest.`,
    deadline: (f: string) => `You can choose and change your menu with this same link until ${f}.`,
    amenity: "For the table (included)",
    veg: "Vegetarian",
    tiempos: { canape: "Canapé", entrada: "Starter", fuerte: "Main course", postre: "Dessert" } as Record<Tiempo, string>,
    guest: "Guest",
    name: "Name",
    namePh: "Name of the guest",
    kids: "Kids' menu",
    kidsNote: "The kitchen prepares a special menu for children. If they have any allergy or something they don't eat, write it below.",
    allergies: "Allergies or dietary restrictions",
    allergiesPh: "Optional. E.g.: nut allergy",
    comments: "Notes for the kitchen",
    commentsPh: "Optional",
    progress: (a: number, b: number) => `${a} of ${b} menus complete`,
    save: "Save my menu",
    update: "Update my menu",
    saving: "Saving…",
    missing: "A dish or a name is missing. Please check the fields marked in red.",
    saved: "Done! Your menu has been saved.",
    savedHint: (f: string) => `If you want to change anything, come back to this link before ${f}.`,
    already: "We already have your menu. You can review and change it here.",
    closed: "Menu selection is now closed. This is what we have on record.",
    closedHelp: "If you need a change, message us at",
    loading: "Loading your reservation…",
    invalid: "We couldn't find your reservation with this link.",
    invalidHelp: "Message us on WhatsApp and we'll help you:",
    error: "We couldn't save your menu. Please try again in a moment or message us at",
  },
};

const completo = (c: Comensal) => !!c.nombre.trim() && (!!c.infantil || TIEMPOS.every((t) => c[t]));

const NewLightMiMenu = () => {
  const { lang, setLang } = useLanguage();
  const t = TXT[lang];
  const [codigo, setCodigo] = useState("");
  const [estado, setEstado] = useState<"cargando" | "listo" | "invalido">("cargando");
  const [datos, setDatos] = useState<Datos | null>(null);
  const [comensales, setComensales] = useState<Comensal[]>([]);
  const [comentarios, setComentarios] = useState("");
  const [intento, setIntento] = useState(false);
  const [envio, setEnvio] = useState<"" | "guardando" | "ok" | "error">("");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const pedido = q.get("lang");
    if (pedido === "en" || pedido === "es") {
      // LanguageProvider aplica la preferencia guardada después de este efecto: se guarda primero la del enlace.
      localStorage.setItem("lang", pedido);
      setLang(pedido);
    }
    const r = (q.get("r") || "").toUpperCase();
    setCodigo(r);
    if (!r) return setEstado("invalido");
    fetch(`/api/nl-menu?r=${encodeURIComponent(r)}`)
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((d: Datos) => {
        setDatos(d);
        setComensales(d.comensales);
        setComentarios(d.comentarios);
        setEstado("listo");
      })
      .catch(() => setEstado("invalido"));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const fechaCierre = useMemo(() => {
    if (!datos) return "";
    return new Date(datos.cierre).toLocaleString(lang === "es" ? "es-CO" : "en-US", {
      timeZone: "America/Bogota",
      day: "numeric",
      month: "long",
    });
  }, [datos, lang]);

  const cambiar = (i: number, campo: keyof Comensal, valor: string | boolean) => {
    setComensales((cs) => cs.map((c, j) => (j === i ? { ...c, [campo]: valor } : c)));
    if (envio === "ok" || envio === "error") setEnvio("");
  };

  const listos = comensales.filter(completo).length;
  const soloLectura = !!datos && !datos.abierto;

  const guardar = async () => {
    setIntento(true);
    if (listos !== comensales.length) return;
    setEnvio("guardando");
    try {
      const res = await fetch("/api/nl-menu", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ r: codigo, lang, comentarios, comensales }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setEnvio("ok");
      setDatos((d) => (d ? { ...d, respondio: true } : d));
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "nl_menu_saved", guests: comensales.length, language: lang });
    } catch {
      setEnvio("error");
    }
  };

  const wa = `https://wa.me/${NEW_LIGHT.whatsappNumber}`;
  const contacto = (
    <a href={wa} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline whitespace-nowrap">
      {NEW_LIGHT.whatsappDisplay}
    </a>
  );

  return (
    <>
      <Helmet>
        <html lang={lang} />
        <title>{t.title}</title>
        <meta name="robots" content="noindex, nofollow, noarchive" />
        <meta name="googlebot" content="noindex, nofollow" />
        <meta name="referrer" content="no-referrer" />
      </Helmet>
      <main className="min-h-screen bg-background text-foreground pb-32">
        <header className="flex items-center justify-between px-5 sm:px-8 py-5 border-b border-foreground/10">
          <img src={logoGold} alt="Sabine Bistro & Lounge" className="h-10 md:h-14 w-auto" />
          <LanguageSwitcher />
        </header>

        <section className="px-5 sm:px-6 pt-12 pb-8 text-center max-w-2xl mx-auto">
          <p className="font-body text-[10px] sm:text-[11px] tracking-[0.3em] uppercase text-primary mb-4">{t.eyebrow}</p>
          <h1 className="font-display text-5xl sm:text-6xl font-light tracking-[0.14em] leading-none mb-3">NEW LIGHT</h1>
          <p className="font-elegant italic text-lg text-foreground/75">New Year's Eve by Sabine</p>
        </section>

        {estado === "cargando" && <p className="text-center font-elegant text-lg text-foreground/70">{t.loading}</p>}

        {estado === "invalido" && (
          <div className="max-w-md mx-auto px-5 text-center">
            <p className="font-elegant text-xl mb-3">{t.invalid}</p>
            <p className="font-elegant text-foreground/70">
              {t.invalidHelp} {contacto}
            </p>
          </div>
        )}

        {estado === "listo" && datos && (
          <div className="max-w-2xl mx-auto px-5 sm:px-6">
            <div className="text-center mb-10">
              <p className="font-display text-2xl sm:text-3xl mb-4">
                {t.hello}, {datos.reserva}
              </p>
              <p className="font-elegant text-lg text-foreground/80 leading-relaxed mb-3">{t.intro(datos.personas)}</p>
              {soloLectura ? (
                <p className="font-elegant italic text-primary">
                  {t.closed} {t.closedHelp} {contacto}
                </p>
              ) : (
                <>
                  <p className="font-elegant italic text-foreground/60">{t.deadline(fechaCierre)}</p>
                  {datos.respondio && envio !== "ok" && <p className="font-elegant italic text-primary mt-2">{t.already}</p>}
                </>
              )}
            </div>

            <div className="border border-primary/30 px-5 py-4 mb-10 text-center">
              <p className="font-body text-[10px] tracking-[0.25em] uppercase text-primary mb-1">{t.amenity}</p>
              <p className="font-elegant text-foreground/80">{AMENIDAD[lang]}</p>
            </div>

            {comensales.map((c, i) => {
              const faltaNombre = intento && !c.nombre.trim();
              return (
                <fieldset key={i} disabled={soloLectura} className="border border-foreground/15 p-5 sm:p-6 mb-8">
                  <legend className="px-2 font-body text-[11px] tracking-[0.25em] uppercase text-primary">
                    {t.guest} {i + 1}
                    {completo(c) && " ✓"}
                  </legend>

                  <label className="block mb-6">
                    <span className="block font-body text-[11px] tracking-[0.15em] uppercase text-foreground/60 mb-2">{t.name}</span>
                    <input
                      value={c.nombre}
                      maxLength={80}
                      onChange={(e) => cambiar(i, "nombre", e.target.value)}
                      placeholder={t.namePh}
                      className={`w-full bg-transparent border-b ${faltaNombre ? "border-red-500" : "border-foreground/25"} focus:border-primary outline-none py-2 font-elegant text-lg`}
                    />
                  </label>

                  <label className="flex gap-3 items-center mb-6 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={!!c.infantil}
                      onChange={(e) => cambiar(i, "infantil", e.target.checked)}
                      className="accent-[hsl(var(--primary))] w-4 h-4"
                    />
                    <span className="font-body text-[11px] tracking-[0.15em] uppercase text-foreground/80">{t.kids}</span>
                  </label>

                  {c.infantil && <p className="font-elegant text-base text-foreground/80 mb-6 border-l-2 border-primary pl-4">{t.kidsNote}</p>}

                  {!c.infantil && TIEMPOS.map((tiempo) => {
                    const falta = intento && !c[tiempo];
                    return (
                      <div key={tiempo} role="radiogroup" aria-label={t.tiempos[tiempo]} className="mb-6">
                        <p className={`font-display text-xl mb-3 ${falta ? "text-red-400" : "text-foreground"}`}>{t.tiempos[tiempo]}</p>
                        <div className="space-y-2">
                          {MENU_NL[tiempo].map((p) => {
                            const sel = c[tiempo] === p.id;
                            return (
                              <label
                                key={p.id}
                                className={`flex gap-3 items-start border px-4 py-3 cursor-pointer transition-colors ${
                                  sel ? "border-primary bg-primary/10" : falta ? "border-red-500/60" : "border-foreground/15 hover:border-primary/50"
                                }`}
                              >
                                <input
                                  type="radio"
                                  name={`c${i}-${tiempo}`}
                                  checked={sel}
                                  onChange={() => cambiar(i, tiempo, p.id)}
                                  className="mt-1.5 accent-[hsl(var(--primary))]"
                                />
                                <span className="font-elegant text-base sm:text-lg leading-snug text-foreground/90">
                                  {p[lang]}
                                  {p.veg && (
                                    <span className="ml-2 align-middle font-body text-[9px] tracking-[0.15em] uppercase text-primary border border-primary/50 px-1.5 py-0.5 whitespace-nowrap">
                                      {t.veg}
                                    </span>
                                  )}
                                </span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}

                  <label className="block">
                    <span className="block font-body text-[11px] tracking-[0.15em] uppercase text-foreground/60 mb-2">{t.allergies}</span>
                    <input
                      value={c.alergias}
                      maxLength={200}
                      onChange={(e) => cambiar(i, "alergias", e.target.value)}
                      placeholder={t.allergiesPh}
                      className="w-full bg-transparent border-b border-foreground/25 focus:border-primary outline-none py-2 font-elegant"
                    />
                  </label>
                </fieldset>
              );
            })}

            <label className="block mb-10">
              <span className="block font-body text-[11px] tracking-[0.15em] uppercase text-foreground/60 mb-2">{t.comments}</span>
              <textarea
                value={comentarios}
                maxLength={500}
                disabled={soloLectura}
                onChange={(e) => setComentarios(e.target.value)}
                placeholder={t.commentsPh}
                rows={3}
                className="w-full bg-transparent border border-foreground/25 focus:border-primary outline-none p-3 font-elegant"
              />
            </label>

            {envio === "ok" && (
              <div className="border border-primary px-5 py-4 mb-8 text-center">
                <p className="font-display text-2xl text-primary mb-1">{t.saved}</p>
                <p className="font-elegant text-foreground/75">{t.savedHint(fechaCierre)}</p>
              </div>
            )}
          </div>
        )}

        {estado === "listo" && datos && !soloLectura && (
          <div className="fixed bottom-0 inset-x-0 bg-background/95 backdrop-blur border-t border-foreground/15 px-5 py-4">
            <div className="max-w-2xl mx-auto flex flex-col sm:flex-row items-center gap-3 sm:justify-between">
              <div className="text-center sm:text-left">
                <p className="font-body text-[11px] tracking-[0.15em] uppercase text-foreground/70">{t.progress(listos, comensales.length)}</p>
                {intento && listos !== comensales.length && <p className="font-elegant text-sm text-red-400">{t.missing}</p>}
                {envio === "error" && (
                  <p className="font-elegant text-sm text-red-400">
                    {t.error} {contacto}
                  </p>
                )}
              </div>
              <button
                onClick={guardar}
                disabled={envio === "guardando"}
                className="w-full sm:w-auto px-8 py-3 bg-primary text-background font-body text-xs tracking-[0.25em] uppercase hover:bg-primary/90 disabled:opacity-60"
              >
                {envio === "guardando" ? t.saving : datos.respondio ? t.update : t.save}
              </button>
            </div>
          </div>
        )}
      </main>
    </>
  );
};

export default NewLightMiMenu;
