import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { COLORS, COPPER_GRADIENT } from "../tokens.js";
import { Logo, type LogoProps } from "./logo.js";

function makeSut(props: LogoProps = {}) {
  const sut = renderToStaticMarkup(<Logo {...props} />);
  const fills = [...sut.matchAll(/fill="([^"]+)"/g)].map(([, fill]) => fill);
  return { sut, fills };
}

describe("Logo", () => {
  it("renders the positive horizontal logo with descriptor by default", () => {
    const { sut, fills } = makeSut();

    expect(sut).toContain('viewBox="0 0 807.2 148"');
    expect(fills).toEqual([
      COLORS.noite,
      COLORS.cobre,
      COLORS.noite,
      COLORS.noite,
      COLORS.ardosia,
    ]);
  });

  it("uses white letters and Cobre Claro on the negative tone", () => {
    const { fills } = makeSut({ tone: "negativo" });

    expect(fills).toEqual([
      "#FFFFFF",
      COLORS["cobre-claro"],
      "#FFFFFF",
      "#FFFFFF",
      COLORS["ardosia-clara"],
    ]);
  });

  it("paints every shape with one approved color on the mono tone", () => {
    const { fills } = makeSut({ tone: "mono", monoColor: "preto" });

    expect(new Set(fills)).toEqual(new Set(["#000000"]));
  });

  it("drops the descriptor when descriptor is false", () => {
    const { sut, fills } = makeSut({ descriptor: false });

    expect(sut).toContain('viewBox="0 0 807.2 136"');
    expect(fills).toHaveLength(4);
  });

  it("renders only the d and the p on the symbol layout", () => {
    const { sut, fills } = makeSut({ layout: "simbolo" });

    expect(sut).toContain('viewBox="0 0 150 136"');
    expect(fills).toEqual([COLORS.noite, COLORS.cobre]);
  });

  it("renders the avatar as a negative symbol on an Azul Noite circle", () => {
    const { sut, fills } = makeSut({ layout: "avatar", tone: "positivo" });

    expect(sut).toContain("<circle");
    expect(fills).toEqual([COLORS.noite, "#FFFFFF", COLORS["cobre-claro"]]);
  });

  it("paints only the p with the copper gradient when shine is on", () => {
    const { sut, fills } = makeSut({ shine: true });
    const gradientId = /<linearGradient id="([^"]+)"/.exec(sut)?.[1];

    expect(fills.filter((fill) => fill === `url(#${gradientId})`)).toHaveLength(
      1,
    );
    expect(sut).toContain(`stop-color="${COPPER_GRADIENT.claro[2].color}"`);
  });

  it("uses the dark-background gradient on the negative tone", () => {
    const { sut } = makeSut({ shine: true, tone: "negativo" });

    expect(sut).toContain(`stop-color="${COPPER_GRADIENT.escuro[2].color}"`);
  });

  it("ignores shine on the mono tone", () => {
    const { sut } = makeSut({ shine: true, tone: "mono" });

    expect(sut).not.toContain("linearGradient");
  });

  it("keeps the proportion when only the width is given", () => {
    const { sut } = makeSut({ layout: "simbolo", width: 150 });

    expect(sut).toContain('width="150"');
    expect(sut).toContain('height="136"');
  });

  it("is announced with the brand name to screen readers", () => {
    const { sut } = makeSut();

    expect(sut).toContain('aria-label="DP com Resultado"');
  });

  it("is hidden from screen readers when title is null", () => {
    const { sut } = makeSut({ title: null });

    expect(sut).toContain('aria-hidden="true"');
  });
});
