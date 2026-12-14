// Runs after tsc: writes dist/brand-book.html, the self-contained brand
// manual rendered from dist/book (tokens + <Logo />), so it never drifts from
// the code.
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dist = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
const { renderBrandBook } = await import(join(dist, "book", "render.js"));

const html = renderBrandBook();
writeFileSync(join(dist, "brand-book.html"), html);
console.log(
  `dist/brand-book.html generated (${Math.round(html.length / 1024)} KB)`,
);
