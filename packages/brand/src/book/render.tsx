import { readFileSync } from "node:fs";

import { renderToStaticMarkup } from "react-dom/server";

import { FONT } from "../tokens.js";
import { BrandBook } from "./brand-book.js";

/** Path of the font from this file, the same in `src/book` and `dist/book`. */
const FONT_URL = new URL(`../../${FONT.file}`, import.meta.url);

/**
 * `@font-face` rule with the variable Manrope inlined as base64, so the book
 * keeps its typography without network access.
 */
export function buildFontFaces(): string {
  const font = readFileSync(FONT_URL).toString("base64");
  return `@font-face{font-family:'${FONT.family}';font-style:normal;font-weight:100 800;font-display:swap;src:url(data:font/ttf;base64,${font}) format('truetype')}`;
}

/** The brand book as one self-contained HTML document (no external requests). */
export function renderBrandBook(): string {
  return `<!doctype html>${renderToStaticMarkup(<BrandBook fontFaces={buildFontFaces()} />)}`;
}
