import { Section } from "./section.js";

const RULES = [
  "Um assunto por peça.",
  "Todo número com fonte (lei, artigo, portaria), conferido na véspera de publicar.",
  "“Você” é sempre o dono da empresa, nunca o trabalhador.",
  "Terminar com uma ação: comentar uma palavra, chamar no WhatsApp, salvar o post.",
  "No máximo um emoji por peça e nenhum dentro de arte ou vídeo.",
  "Nunca expor cliente.",
  "Trocar sigla por dinheiro: o dono liga para multa, processo e hora extra, não para “eSocial”.",
  "Sem travessão em texto público: use vírgula, dois-pontos ou duas frases.",
];

const USE = [
  "em dia",
  "sob controle",
  "previsível",
  "prazo",
  "custo real",
  "conferido",
  "passo a passo",
  "sem susto no fim do mês",
];

const AVOID = [
  "alavancar",
  "transformar",
  "soluções completas",
  "coração da empresa",
  "juridiquês",
  "“fique tranquilo”",
  "promessas vagas",
];

/** Chapter 5: how the brand talks. Full version in project-voice-tone.md. */
export function VoiceSection() {
  return (
    <Section
      id="voz"
      intro="Firme, claro e do lado do dono. Governante (dá ordem e previsibilidade) com Sábio (explica com a conta feita e a fonte citada)."
      title="Voz e tom"
    >
      <ul className="rules">
        {RULES.map((rule) => (
          <li key={rule}>{rule}</li>
        ))}
      </ul>
      <div className="grid two" style={{ marginTop: 24 }}>
        <figure className="tile">
          <figcaption>
            <strong>A marca usa</strong>
            <span>{USE.join(" · ")}</span>
          </figcaption>
        </figure>
        <figure className="tile">
          <figcaption>
            <strong>A marca evita</strong>
            <span>{AVOID.join(" · ")}</span>
          </figcaption>
        </figure>
      </div>
      <h3>Antes e depois</h3>
      <div className="grid two">
        <p className="example bad">
          Transforme sua gestão de pessoas! O Departamento Pessoal é o coração
          da sua empresa. Conte com soluções completas!
        </p>
        <p className="example">
          Desde 16/12, a jornada máxima é de 42 horas. Se sua equipe trabalha
          6x1, a escala precisa mudar e o eSocial tem prazo até 15/01. No
          carrossel, o passo a passo.
        </p>
      </div>
    </Section>
  );
}
