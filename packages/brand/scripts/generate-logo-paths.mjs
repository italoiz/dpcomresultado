// Gera src/logo-paths.ts a partir dos SVGs oficiais em assets/logos/.
// Os SVGs são a fonte da verdade (vieram do gerador do manual de marca);
// src/logo-paths.test.ts falha se os dois se desencontrarem.
// Uso: pnpm --filter @repo/brand generate:logo-paths
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { parseLogoSvg } from "./parse-logo-svg.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

/** Layout do <Logo /> → arquivo SVG (versão positiva) de onde saem as formas. */
const SOURCES = {
  horizontal: "eixo-horizontal-positivo.svg",
  "horizontal-sem-descritor": "eixo-horizontal-sem-descritor-positivo.svg",
  vertical: "eixo-vertical-positivo.svg",
  simbolo: "eixo-simbolo-positivo.svg",
};

const layouts = {};
for (const [layout, file] of Object.entries(SOURCES)) {
  const svg = readFileSync(join(root, "assets/logos", file), "utf8");
  layouts[layout] = parseLogoSvg(svg);
}

const symbol = layouts.simbolo;
const out = `// Arquivo gerado por scripts/generate-logo-paths.mjs. Não edite à mão.
// Fonte: assets/logos/eixo-*-positivo.svg (manual de marca, dez/2026).

/** Formas do símbolo Eixo d|p, no sistema de coordenadas do próprio símbolo. */
export const SYMBOL_PATHS = ${JSON.stringify({ d: symbol.d, p: symbol.p }, null, 2)} as const;

/** Caixa do símbolo: viewBox "-51 -44 102 88". */
export const SYMBOL_BOX = { height: 88, width: 102, x: -51, y: -44 } as const;

export interface LogoLayoutGeometry {
  /** Caminhos do descritor "Gestão de Departamento Pessoal" (cor de apoio). */
  descriptor: readonly string[];
  /** Posição e escala do símbolo dentro do viewBox. */
  symbol: { readonly scale: number; readonly x: number; readonly y: number };
  viewBox: { readonly height: number; readonly width: number };
  /** Caminhos do nome "com Resultado" (cor do texto). */
  wordmark: readonly string[];
}

export const LOGO_LAYOUTS = {
${Object.entries(layouts)
  .map(
    ([layout, g]) => `  ${JSON.stringify(layout)}: {
    descriptor: ${JSON.stringify(g.descriptor)},
    symbol: ${JSON.stringify(g.symbol)},
    viewBox: ${JSON.stringify(g.viewBox)},
    wordmark: ${JSON.stringify(g.wordmark)},
  },`,
  )
  .join("\n")}
} as const satisfies Record<string, LogoLayoutGeometry>;

export type LogoLayoutName = keyof typeof LOGO_LAYOUTS;
`;

writeFileSync(join(root, "src/logo-paths.ts"), out);
console.log("src/logo-paths.ts atualizado");
