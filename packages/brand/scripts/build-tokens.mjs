// Depois do tsc: gera dist/tokens.css (variáveis CSS para HTML, slides e
// e-mails) e dist/tokens.json (para scripts em outras linguagens) a partir de
// dist/tokens.js, para que nada copie um hex à mão.
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dist = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
const tokens = await import(join(dist, "tokens.js"));

const gradient = (stops) =>
  `linear-gradient(135deg, ${stops.map((s) => `${s.color} ${Math.round(s.offset * 100)}%`).join(", ")})`;

const css = `/* Gerado por @repo/brand (scripts/build-tokens.mjs). Não edite à mão. */
:root {
${Object.entries(tokens.COLORS)
  .map(([name, hex]) => `  --dpcr-${name}: ${hex};`)
  .join("\n")}
  --dpcr-cobre-degrade-claro: ${gradient(tokens.COPPER_GRADIENT.claro)};
  --dpcr-cobre-degrade-escuro: ${gradient(tokens.COPPER_GRADIENT.escuro)};
  --dpcr-font: ${tokens.FONT.stack};
}
`;

const json = {
  brand: tokens.BRAND,
  colors: tokens.COLORS,
  colorRoles: tokens.COLOR_ROLES,
  copperGradient: tokens.COPPER_GRADIENT,
  font: tokens.FONT,
  formats: tokens.FORMATS,
  logoMinWidth: tokens.LOGO_MIN_WIDTH,
  logoTones: tokens.LOGO_TONES,
};

writeFileSync(join(dist, "tokens.css"), css);
writeFileSync(join(dist, "tokens.json"), `${JSON.stringify(json, null, 2)}\n`);
console.log("dist/tokens.css e dist/tokens.json gerados");
