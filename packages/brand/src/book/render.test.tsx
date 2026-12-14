import { describe, expect, it } from "vitest";

import { COLORS, FORMATS, LOGO_MIN_WIDTH } from "../tokens.js";
import { renderBrandBook } from "./render.js";

function makeSut() {
  const sut = renderBrandBook();
  return { sut };
}

describe("renderBrandBook", () => {
  it("makes no request to the network", () => {
    const { sut } = makeSut();

    expect(sut).not.toMatch(/<link|<script|<iframe|<img/i);
    expect(sut).not.toMatch(/url\((?!data:|#)/);
    expect(sut).not.toMatch(/src="http/);
  });

  it("inlines the Manrope font", () => {
    const { sut } = makeSut();

    expect(sut.match(/@font-face/g)).toHaveLength(1);
    expect(sut).toContain("src:url(data:font/ttf;base64,");
  });

  it("lists every color of the palette", () => {
    const { sut } = makeSut();

    for (const hex of Object.values(COLORS)) expect(sut).toContain(hex);
  });

  it("lists every format and minimum logo width", () => {
    const { sut } = makeSut();

    for (const { height, width } of Object.values(FORMATS))
      expect(sut).toContain(`${width} × ${height}`);
    for (const { px } of Object.values(LOGO_MIN_WIDTH))
      expect(sut).toContain(`${px} px`);
  });

  it("links every chapter of the navigation to a section", () => {
    const { sut } = makeSut();
    const links = [...sut.matchAll(/<a href="#([^"]+)"/g)].map(([, id]) => id);

    expect(links.length).toBeGreaterThan(0);
    for (const id of links)
      expect(sut).toContain(`<section class="section" id="${id}"`);
  });

  it("names only logo files that exist in assets/logos", async () => {
    const { readdirSync } = await import("node:fs");
    const files = readdirSync(new URL("../../assets/logos", import.meta.url));
    const { sut } = makeSut();
    const named = [...sut.matchAll(/<code>(eixo-[^<]+\.svg)<\/code>/g)].map(
      ([, file]) => file,
    );

    expect(named.length).toBeGreaterThan(0);
    for (const file of named) expect(files).toContain(file);
  });
});
