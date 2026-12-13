// Lê um SVG positivo do logo e separa as formas pela cor:
// d = Azul Noite dentro do <g> do símbolo, p = Cobre, nome = Azul Noite fora
// do <g>, descritor = Ardósia.
const NOITE = "#0A1628";
const COBRE = "#A86A3D";
const ARDOSIA = "#4A4F5A";

/** @param {string} svg */
export function parseLogoSvg(svg) {
  const viewBox = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg);
  const transform =
    /<g transform="translate\(([-\d.]+) ([-\d.]+)\) scale\(([\d.]+)\)">([\s\S]*?)<\/g>/.exec(
      svg,
    );
  if (!viewBox || !transform)
    throw new Error("SVG do logo fora do formato esperado");

  const pathsOf = (chunk) =>
    [...chunk.matchAll(/<path d="([^"]+)" fill="([^"]+)"/g)].map(
      ([, d, fill]) => ({ d, fill }),
    );

  const inSymbol = pathsOf(transform[4]);
  const outside = pathsOf(svg.replace(transform[0], ""));
  const symbolD = inSymbol.find((p) => p.fill === NOITE);
  const symbolP = inSymbol.find((p) => p.fill === COBRE);
  if (!symbolD || !symbolP) throw new Error("Símbolo sem d ou p");

  return {
    d: symbolD.d,
    descriptor: outside.filter((p) => p.fill === ARDOSIA).map((p) => p.d),
    p: symbolP.d,
    symbol: {
      scale: Number(transform[3]),
      x: Number(transform[1]),
      y: Number(transform[2]),
    },
    viewBox: { height: Number(viewBox[2]), width: Number(viewBox[1]) },
    wordmark: outside.filter((p) => p.fill === NOITE).map((p) => p.d),
  };
}
