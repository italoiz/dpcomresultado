import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

// @ts-expect-error: script em JS puro, sem tipos
import { parseLogoSvg } from "../scripts/parse-logo-svg.mjs";
import { LOGO_LAYOUTS, SYMBOL_PATHS } from "./logo-paths.js";

const ASSETS = join(import.meta.dirname, "../assets/logos");

const SOURCES = {
  horizontal: "eixo-horizontal-positivo.svg",
  "horizontal-sem-descritor": "eixo-horizontal-sem-descritor-positivo.svg",
  vertical: "eixo-vertical-positivo.svg",
  simbolo: "eixo-simbolo-positivo.svg",
} as const;

function makeSut(file: string) {
  const sut = parseLogoSvg(readFileSync(join(ASSETS, file), "utf8"));
  return { sut };
}

describe("LOGO_LAYOUTS", () => {
  it.each(Object.entries(SOURCES))(
    "matches the official SVG of the %s layout",
    (layout, file) => {
      const { sut } = makeSut(file);

      expect(LOGO_LAYOUTS[layout as keyof typeof SOURCES]).toEqual({
        descriptor: sut.descriptor,
        symbol: sut.symbol,
        viewBox: sut.viewBox,
        wordmark: sut.wordmark,
      });
    },
  );
});

describe("SYMBOL_PATHS", () => {
  it("matches the d and p of the official symbol", () => {
    const { sut } = makeSut(SOURCES.simbolo);

    expect(SYMBOL_PATHS).toEqual({ d: sut.d, p: sut.p });
  });

  it("draws the p as the d rotated 180 degrees", () => {
    const rotate = (path: string) =>
      path.replace(/-?\d+(\.\d+)?/g, (n) => String(-Number(n)));
    const arcFlags = /A(-?[\d.]+) (-?[\d.]+) (-?[\d.]+) (-?[\d.]+) (-?[\d.]+)/g;
    const normalize = (path: string) =>
      path.replace(
        arcFlags,
        (_m, rx, ry, rot, large, sweep) =>
          `A${Math.abs(rx)} ${Math.abs(ry)} ${Math.abs(rot)} ${Math.abs(large)} ${Math.abs(sweep)}`,
      );

    expect(normalize(rotate(SYMBOL_PATHS.d))).toBe(normalize(SYMBOL_PATHS.p));
  });
});
