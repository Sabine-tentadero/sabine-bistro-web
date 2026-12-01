import { describe, expect, it } from "vitest";
import { MENU_NL, TIEMPOS } from "@/data/newLightMenu";
import { MENU_ES } from "../../api/nl-menu.js";

describe("menú NEW LIGHT", () => {
  it("la página y la API tienen los mismos platos con el mismo texto en español", () => {
    for (const t of TIEMPOS) {
      const pagina = Object.fromEntries(MENU_NL[t].map((p) => [p.id, p.es]));
      expect(pagina).toEqual(MENU_ES[t]);
    }
  });
});
