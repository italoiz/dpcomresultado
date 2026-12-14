// Reads a positive logo SVG and splits its shapes by fill color:
// d = Azul Noite inside the symbol's <g>, p = Cobre, wordmark = Azul Noite
// outside the <g>, descriptor = Ardósia.
const NAVY = "#0A1628";
const COPPER = "#A86A3D";
const SLATE = "#4A4F5A";

/** @param {string} svg */
export function parseLogoSvg(svg) {
  const viewBox = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg);
  const transform =
    /<g transform="translate\(([-\d.]+) ([-\d.]+)\) scale\(([\d.]+)\)">([\s\S]*?)<\/g>/.exec(
      svg,
    );
  if (!viewBox || !transform)
    throw new Error("Logo SVG is not in the expected format");

  const pathsOf = (chunk) =>
    [...chunk.matchAll(/<path d="([^"]+)" fill="([^"]+)"/g)].map(
      ([, d, fill]) => ({ d, fill }),
    );

  const inSymbol = pathsOf(transform[4]);
  const outside = pathsOf(svg.replace(transform[0], ""));
  const symbolD = inSymbol.find((p) => p.fill === NAVY);
  const symbolP = inSymbol.find((p) => p.fill === COPPER);
  if (!symbolD || !symbolP)
    throw new Error("Symbol is missing the d or p shape");

  return {
    d: symbolD.d,
    descriptor: outside.filter((p) => p.fill === SLATE).map((p) => p.d),
    p: symbolP.d,
    symbol: {
      scale: Number(transform[3]),
      x: Number(transform[1]),
      y: Number(transform[2]),
    },
    viewBox: { height: Number(viewBox[2]), width: Number(viewBox[1]) },
    wordmark: outside.filter((p) => p.fill === NAVY).map((p) => p.d),
  };
}
