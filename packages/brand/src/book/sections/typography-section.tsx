import { BRAND, FONT, TYPE_SCALE_SOCIAL } from "../../tokens.js";
import { Section } from "./section.js";

const WEIGHT_LABELS: Record<keyof typeof FONT.weights, string> = {
  regular: "Regular",
  medium: "Medium",
  semibold: "SemiBold",
  bold: "Bold",
  extrabold: "ExtraBold",
};

const SCALE_LABELS: Record<keyof typeof TYPE_SCALE_SOCIAL, [string, string]> = {
  title: ["Título", "42h por semana desde 16/12"],
  subtitle: ["Subtítulo", "A escala 6x1 precisa mudar"],
  body: ["Texto de apoio", "Atualize a jornada no eSocial até 15/01."],
  label: ["Rótulo, @ e fonte", "Fonte: EC 141/2026 · @dpcomresultado"],
};

/** Chapter 4: Manrope, its weights and the social media type scale. */
export function TypographySection() {
  return (
    <Section
      id="tipografia"
      intro="Manrope, uma família para tudo: geométrica, gratuita e com números muito claros. É a mesma fonte do logo. Na falta dela, Arial."
      title="Tipografia"
    >
      <div className="type-list">
        {Object.entries(FONT.weights).map(([key, weight]) => (
          <div className="type-row" key={key}>
            <div className="type-meta">
              <strong>{WEIGHT_LABELS[key as keyof typeof FONT.weights]}</strong>
              <span>{weight}</span>
            </div>
            <p style={{ fontSize: 28, fontWeight: weight }}>{BRAND.headline}</p>
          </div>
        ))}
      </div>

      <h3>Escala para arte de Instagram (1080 px de largura)</h3>
      <div className="type-list">
        {Object.entries(TYPE_SCALE_SOCIAL).map(([key, { size, weight }]) => {
          const [label, sample] =
            SCALE_LABELS[key as keyof typeof TYPE_SCALE_SOCIAL];
          return (
            <div className="type-row" key={key}>
              <div className="type-meta">
                <strong>{label}</strong>
                <span>
                  {weight} · {size[0]} a {size[1]} px
                </span>
              </div>
              <p style={{ fontSize: size[0] / 2.4, fontWeight: weight }}>
                {sample}
              </p>
            </div>
          );
        })}
      </div>
      <p className="note">
        Amostras em escala reduzida. Título em até 3 linhas, texto alinhado à
        esquerda, números sempre em ExtraBold e nada de frase inteira em caixa
        alta. Arquivo: <code>{FONT.file}</code> (licença OFL).
      </p>
    </Section>
  );
}
