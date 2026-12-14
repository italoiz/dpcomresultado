import { contrastRatio } from "../../contrast.js";
import {
  COLOR_PROPORTION,
  COLOR_ROLES,
  COLORS,
  COPPER_GRADIENT,
  type ColorToken,
  type GradientStop,
  PRINT_COLORS,
} from "../../tokens.js";
import { Section } from "./section.js";

/** Use-case labels in pt-BR, since the token roles are written in en_US. */
const USES: Record<ColorToken, string> = {
  noite: "Base: fundos escuros, logo e títulos",
  "card-escuro": "Cards e superfícies sobre o Azul Noite",
  cobre: "O p do símbolo e um destaque por peça",
  "cobre-claro": "O cobre sobre o Azul Noite",
  "cobre-texto": "Texto cobre pequeno em fundo claro",
  ardosia: "Texto de apoio e descritor em fundo claro",
  "ardosia-clara": "Texto de apoio e descritor sobre o Azul Noite",
  areia: "Fundos alternados e cards claros",
  linho: "Fundo padrão",
};

const PAIRS: [ColorToken, ColorToken, string][] = [
  ["noite", "linho", "Texto e títulos no fundo padrão"],
  ["cobre-texto", "linho", "Texto cobre pequeno"],
  ["cobre", "linho", "Só títulos grandes e o símbolo"],
  ["cobre-claro", "noite", "Cobre sobre o Azul Noite"],
  ["ardosia", "linho", "Texto de apoio"],
  ["ardosia-clara", "noite", "Texto de apoio no escuro"],
];

const format = (ratio: number) => ratio.toFixed(1).replace(".", ",");

const verdict = (ratio: number) =>
  ratio >= 4.5 ? "AA texto" : ratio >= 3 ? "só texto grande" : "reprovado";

const textOn = (token: ColorToken) =>
  contrastRatio(COLORS.noite, COLORS[token]) >= 4.5 ? COLORS.noite : "#FFFFFF";

const css = (stops: readonly GradientStop[]) =>
  `linear-gradient(135deg, ${stops.map((s) => `${s.color} ${s.offset * 100}%`).join(", ")})`;

/** Chapter 3: the "Noite e cobre" palette, contrast, proportion and print. */
export function PaletteSection() {
  const tokens = Object.keys(COLORS) as ColorToken[];
  return (
    <Section
      id="paleta"
      intro="Azul quase preto para confiança e autoridade, cobre para o lado humano (o p de pessoas) e Linho e Areia no lugar do branco puro, como papel de qualidade."
      title="Paleta “Noite e cobre”"
    >
      <div className="swatches">
        {tokens.map((token) => {
          const print = PRINT_COLORS[token as keyof typeof PRINT_COLORS];
          return (
            <div className="swatch" key={token}>
              <div className="chip" style={{ background: COLORS[token] }} />
              <strong>{COLOR_ROLES[token].name}</strong>
              <code>{COLORS[token]}</code>
              <span>
                Tailwind <code>{token}</code>
              </span>
              {print && <span>CMYK {print.cmyk.join(" ")}</span>}
              <span>{USES[token]}</span>
            </div>
          );
        })}
      </div>

      <h3>Proporção numa peça típica</h3>
      <div className="proportion">
        {Object.entries(COLOR_PROPORTION).map(([token, share]) => (
          <span
            key={token}
            style={{
              background: COLORS[token as ColorToken],
              color: textOn(token as ColorToken),
              flex: share,
            }}
          >
            {COLOR_ROLES[token as ColorToken].name} {Math.round(share * 100)}%
          </span>
        ))}
      </div>
      <p className="note">
        Cobre só em um destaque por peça e no p do símbolo. Fundo padrão Linho;
        Azul Noite para capas e peças escuras.
      </p>

      <h3>Contraste (WCAG)</h3>
      <table>
        <thead>
          <tr>
            <th>Combinação</th>
            <th>Contraste</th>
            <th>Resultado</th>
            <th>Uso</th>
          </tr>
        </thead>
        <tbody>
          {PAIRS.map(([fg, bg, use]) => {
            const ratio = contrastRatio(COLORS[fg], COLORS[bg]);
            return (
              <tr key={`${fg}-${bg}`}>
                <td>
                  <span
                    style={{
                      background: COLORS[bg],
                      border: `1px solid ${COLORS.areia}`,
                      borderRadius: 6,
                      color: COLORS[fg],
                      fontWeight: 700,
                      padding: "2px 8px",
                    }}
                  >
                    {COLOR_ROLES[fg].name} sobre {COLOR_ROLES[bg].name}
                  </span>
                </td>
                <td>{format(ratio)}:1</td>
                <td>{verdict(ratio)}</td>
                <td>{use}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <h3>Degradê cobre (brilho)</h3>
      <div className="grid two">
        <figure className="tile">
          <div
            className="gradient"
            style={{ background: css(COPPER_GRADIENT.light) }}
          />
          <figcaption>
            <strong>Para fundo claro</strong>
            <code>{COPPER_GRADIENT.light.map((s) => s.color).join(" → ")}</code>
          </figcaption>
        </figure>
        <figure className="tile">
          <div
            className="gradient"
            style={{ background: css(COPPER_GRADIENT.dark) }}
          />
          <figcaption>
            <strong>Para o Azul Noite</strong>
            <code>{COPPER_GRADIENT.dark.map((s) => s.color).join(" → ")}</code>
          </figcaption>
        </figure>
      </div>
      <p className="note">
        O CMYK é estimado para papel couché: confirme com prova impressa antes
        da primeira tiragem.
      </p>
    </Section>
  );
}
