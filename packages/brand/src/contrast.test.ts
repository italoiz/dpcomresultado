import { describe, expect, it } from "vitest";

import { contrastRatio } from "./contrast.js";
import { COLORS } from "./tokens.js";

function makeSut() {
  return { sut: contrastRatio };
}

describe("contrastRatio", () => {
  it("returns 21 for black on white", () => {
    const { sut } = makeSut();

    expect(sut("#000000", "#FFFFFF")).toBeCloseTo(21, 1);
  });

  it("does not depend on the order of the colors", () => {
    const { sut } = makeSut();

    expect(sut(COLORS.noite, COLORS.linho)).toBe(
      sut(COLORS.linho, COLORS.noite),
    );
  });

  it("rejects a color outside the #RRGGBB format", () => {
    const { sut } = makeSut();

    expect(() => sut("cobre", COLORS.linho)).toThrow("Cor inválida");
  });
});

describe("palette contrast (manual de marca)", () => {
  it.each([
    ["Azul Noite sobre Linho", COLORS.noite, COLORS.linho, 15],
    ["Cobre Texto sobre Linho", COLORS["cobre-texto"], COLORS.linho, 4.5],
    ["Cobre Claro sobre Azul Noite", COLORS["cobre-claro"], COLORS.noite, 7],
    ["Ardósia sobre Linho", COLORS.ardosia, COLORS.linho, 4.5],
    [
      "Ardósia Clara sobre Azul Noite",
      COLORS["ardosia-clara"],
      COLORS.noite,
      4.5,
    ],
  ])("keeps %s at or above %s:1", (_label, text, background, minimum) => {
    const { sut } = makeSut();

    expect(sut(text, background)).toBeGreaterThanOrEqual(minimum);
  });

  it("keeps Cobre on Linho below 4.5:1, which is why it is not used for small text", () => {
    const { sut } = makeSut();

    expect(sut(COLORS.cobre, COLORS.linho)).toBeLessThan(4.5);
  });
});
