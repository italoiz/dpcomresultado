import { Logo } from "../../components/logo.js";
import { BRAND } from "../../tokens.js";
import { Section } from "./section.js";

/** Chapter 1: the Eixo d|p idea and why it was chosen. */
export function ConceptSection() {
  return (
    <Section
      id="conceito"
      intro="O símbolo nasce das letras da sigla: o d girado 180° é o p. D de departamento, p de pessoal. O d fica na cor do texto e o p em cobre."
      title="O conceito: Eixo d|p"
    >
      <div className="grid two">
        <figure className="tile">
          <div className="stage light">
            <Logo height={72} layout="symbol" />
          </div>
          <figcaption>
            <strong>“{BRAND.signature}”</strong>
            <span>
              Quando a parte de pessoal está em ordem, os dois lados ficam em
              equilíbrio.
            </span>
          </figcaption>
        </figure>
        <figure className="tile">
          <div className="stage light">
            <Logo height={56} />
          </div>
          <figcaption>
            <strong>Lê-se “{BRAND.logoReads}”</strong>
            <span>
              O símbolo substitui as letras “DP”, numa palavra só. Nunca escreva
              “DP” ao lado do símbolo.
            </span>
          </figcaption>
        </figure>
      </div>
      <h3>Por que esse conceito</h3>
      <ul className="rules">
        <li>É exclusivo: só existe porque o nome tem d e p.</li>
        <li>
          A simetria comunica ordem e controle (arquétipo Governante, com o
          Sábio como apoio).
        </li>
        <li>
          Não usa metáfora literal. Visto, calendário, balança e aperto de mão
          são clichês do setor e ficaram de fora.
        </li>
        <li>Funciona pequeno e senta na linha do texto.</li>
      </ul>
      <p className="note">
        Ponto de atenção: o símbolo sozinho mostra “dp”, mas não diz o ramo. Por
        isso o descritor “{BRAND.descriptor}” vai nas versões completas, o nome
        por extenso aparece em todo campo de texto e o símbolo sozinho só entra
        onde o nome já aparece ao lado.
      </p>
    </Section>
  );
}
