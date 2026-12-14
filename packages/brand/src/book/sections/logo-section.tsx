import type { CSSProperties } from "react";

import {
  Logo,
  type LogoLayout,
  type LogoProps,
} from "../../components/logo.js";
import { LOGO_MIN_WIDTH, SYMBOL_GEOMETRY } from "../../tokens.js";
import { Section } from "./section.js";

interface Version {
  file: string;
  label: string;
  props: LogoProps;
  use: string;
}

const VERSIONS: Version[] = [
  {
    file: "eixo-horizontal-positivo.svg",
    label: "Horizontal com descritor",
    props: {},
    use: "Versão principal: site, proposta, assinatura de e-mail.",
  },
  {
    file: "eixo-horizontal-sem-descritor-positivo.svg",
    label: "Horizontal sem descritor",
    props: { descriptor: false },
    use: "Abaixo de 260 px de largura e em rodapés de post.",
  },
  {
    file: "eixo-vertical-positivo.svg",
    label: "Vertical",
    props: { layout: "vertical" },
    use: "Espaços quadrados.",
  },
  {
    file: "eixo-simbolo-positivo.svg",
    label: "Símbolo",
    props: { layout: "symbol" },
    use: "Favicon, marca d'água, só onde o nome já aparece ao lado.",
  },
  {
    file: "eixo-avatar-instagram-brilho.svg",
    label: "Avatar",
    props: { layout: "avatar", shine: true },
    use: "Foto de perfil: símbolo em negativo num círculo Azul Noite.",
  },
];

interface Tone {
  label: string;
  props: LogoProps;
  stage: string;
  use: string;
}

const TONES: Tone[] = [
  {
    label: "Positivo",
    props: { tone: "positive" },
    stage: "light",
    use: "Fundo Linho, Areia ou branco.",
  },
  {
    label: "Negativo",
    props: { tone: "negative" },
    stage: "dark",
    use: "Sobre o Azul Noite ou foto escura.",
  },
  {
    label: "Mono noite",
    props: { monoColor: "navy", tone: "mono" },
    stage: "sand",
    use: "Carimbo, bordado, brinde.",
  },
  {
    label: "Mono branco",
    props: { monoColor: "white", tone: "mono" },
    stage: "copper",
    use: "Sobre cobre ou foto escura.",
  },
  {
    label: "Mono preto",
    props: { monoColor: "black", tone: "mono" },
    stage: "light",
    use: "Nota fiscal, impressão sem cor.",
  },
];

const MIN_WIDTH_LABELS: Record<keyof typeof LOGO_MIN_WIDTH, string> = {
  horizontal: "Horizontal com descritor",
  "horizontal-no-descriptor": "Horizontal sem descritor",
  vertical: "Vertical",
  symbol: "Símbolo",
  "symbol-shine": "Símbolo com brilho",
};

/** Mistakes shown crossed out; each one is drawn with CSS on the real logo. */
const MISUSES: {
  label: string;
  props: LogoProps;
  stage: string;
  style?: CSSProperties;
  extra?: string;
}[] = [
  {
    label: "Distorcer",
    props: { descriptor: false },
    stage: "light",
    style: { transform: "scaleX(1.5)" },
  },
  {
    label: "Girar o símbolo",
    props: { layout: "symbol" },
    stage: "light",
    style: { transform: "rotate(90deg)" },
  },
  {
    extra: "DP",
    label: "Repetir “DP” ao lado",
    props: { layout: "symbol" },
    stage: "light",
  },
  {
    label: "Fundo sem contraste",
    props: { descriptor: false },
    stage: "copper",
  },
  {
    label: "Sombra ou contorno",
    props: { descriptor: false },
    stage: "light",
    style: { filter: "drop-shadow(4px 6px 3px rgba(0,0,0,.45))" },
  },
];

function heightFor(layout: LogoLayout | undefined): number {
  if (layout === "symbol" || layout === "avatar") return 72;
  if (layout === "vertical") return 96;
  return 44;
}

/** Chapter 2: versions, tones, shine, minimum sizes, construction and misuse. */
export function LogoSection() {
  return (
    <Section
      id="logo"
      intro="Use sempre o desenho oficial: o componente <Logo /> no código ou os SVGs de packages/brand/assets/logos. Nunca redesenhe, recolora ou distorça."
      title="Logo"
    >
      <h3>Versões</h3>
      <div className="grid three">
        {VERSIONS.map(({ file, label, props, use }) => (
          <figure className="tile" key={file}>
            <div className="stage light">
              <Logo height={heightFor(props.layout)} {...props} />
            </div>
            <figcaption>
              <strong>{label}</strong>
              <span>{use}</span>
              <code>{file}</code>
            </figcaption>
          </figure>
        ))}
      </div>

      <h3>Tons</h3>
      <div className="grid five">
        {TONES.map(({ label, props, stage, use }) => (
          <figure className="tile" key={label}>
            <div className={`stage ${stage}`}>
              <Logo descriptor={false} height={30} {...props} />
            </div>
            <figcaption>
              <strong>{label}</strong>
              <span>{use}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <h3>Fosco ou com brilho</h3>
      <div className="grid two">
        <figure className="tile">
          <div className="stage light" style={{ gap: 40 }}>
            <Logo height={88} layout="symbol" />
            <Logo height={88} layout="symbol" shine />
          </div>
          <figcaption>
            <strong>Fundo claro: fosco (padrão) e brilho</strong>
          </figcaption>
        </figure>
        <figure className="tile">
          <div className="stage dark" style={{ gap: 40 }}>
            <Logo height={88} layout="symbol" tone="negative" />
            <Logo height={88} layout="symbol" shine tone="negative" />
          </div>
          <figcaption>
            <strong>Azul Noite: fosco (padrão) e brilho</strong>
          </figcaption>
        </figure>
      </div>
      <p className="note">
        O cobre fosco é o padrão. O brilho é para momentos especiais (foto de
        perfil, capa de destaque, post de lançamento, capa de proposta): só no
        p, só em tela, acima de 48 px e um degradê por peça. No impresso, o
        brilho de verdade é hot stamping cobre.
      </p>

      <h3>Tamanho mínimo e área de proteção</h3>
      <div className="grid two">
        <table>
          <thead>
            <tr>
              <th>Versão</th>
              <th>Digital</th>
              <th>Impresso</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(LOGO_MIN_WIDTH).map(([key, { mm, px }]) => (
              <tr key={key}>
                <td>{MIN_WIDTH_LABELS[key as keyof typeof LOGO_MIN_WIDTH]}</td>
                <td>{px} px</td>
                <td>{mm === null ? "não imprimir" : `${mm} mm`}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <figure className="tile">
          <div className="stage light">
            <div className="clearspace">
              <Logo descriptor={false} height={44} />
            </div>
          </div>
          <figcaption>
            <span>
              Em volta do logo, deixe livre meio bojo (½ X): nada de texto,
              borda ou imagem. Os SVGs já trazem essa margem.
            </span>
          </figcaption>
        </figure>
      </div>

      <h3>Construção do símbolo</h3>
      <table>
        <thead>
          <tr>
            <th>Medida</th>
            <th>Valor</th>
            <th>Regra</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>X (bojo)</td>
            <td>{SYMBOL_GEOMETRY.x}</td>
            <td>Diâmetro do bojo, igual à altura-x da Manrope.</td>
          </tr>
          <tr>
            <td>T (haste)</td>
            <td>{SYMBOL_GEOMETRY.t}</td>
            <td>¼ de X, igual à haste da Manrope ExtraBold.</td>
          </tr>
          <tr>
            <td>A (ascendente)</td>
            <td>{SYMBOL_GEOMETRY.a}</td>
            <td>O d sobe e o p desce a mesma medida.</td>
          </tr>
          <tr>
            <td>G (vão do eixo)</td>
            <td>{SYMBOL_GEOMETRY.g}</td>
            <td>Espaço entre as hastes. Nunca fechar nem abrir.</td>
          </tr>
        </tbody>
      </table>
      <p className="note">
        Unidades do viewBox -51 -44 102 88. O símbolo senta na linha de base do
        texto.
      </p>

      <h3>Usos incorretos</h3>
      <div className="grid five">
        {MISUSES.map(({ extra, label, props, stage, style }) => (
          <figure className="tile wrong" key={label}>
            <div className={`stage ${stage}`} style={{ gap: 8 }}>
              <Logo
                height={props.layout === "symbol" ? 48 : 22}
                style={style}
                title={null}
                {...props}
              />
              {extra && <strong style={{ fontSize: 34 }}>{extra}</strong>}
            </div>
            <figcaption>
              <strong>{label}</strong>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="note">
        Também não: trocar as cores do d e do p, usar cores fora da paleta,
        abrir ou fechar o vão do eixo, brilho dourado.
      </p>
    </Section>
  );
}
