import { Section } from "./section.js";

const LOGO_EXAMPLE = `import { Logo } from "@repo/brand/logo";

<Logo />                                          // horizontal, positive, with descriptor
<Logo tone="negative" height={48} />              // on Azul Noite
<Logo descriptor={false} width={180} />           // below 260 px wide
<Logo layout="symbol" width={32} />               // symbol alone
<Logo layout="avatar" shine />                    // profile picture
<Logo tone="mono" monoColor="white" />            // navy, white or black`;

const TOKENS_EXAMPLE = `import { COLORS, FONT } from "@repo/brand/tokens";
import { contrastRatio } from "@repo/brand/contrast";

// Tailwind: bg-noite, text-cobre-claro, bg-linho...
// Plain HTML or slides: @repo/brand/tokens.css (--dpcr-noite, --dpcr-cobre...)`;

/** Chapter 7: where each brand asset lives in code. */
export function DevelopersSection() {
  return (
    <Section
      id="codigo"
      intro="Tudo que leva a marca importa de packages/brand. Nunca copie hex, fonte ou desenho do logo."
      title="No código"
    >
      <pre>
        <code>{LOGO_EXAMPLE}</code>
      </pre>
      <pre>
        <code>{TOKENS_EXAMPLE}</code>
      </pre>
      <table>
        <tbody>
          <tr>
            <td>Logo como arquivo</td>
            <td>
              <code>packages/brand/assets/logos/eixo-*.svg</code> (30 arquivos)
            </td>
          </tr>
          <tr>
            <td>Fonte</td>
            <td>
              <code>packages/brand/assets/fonts/Manrope-wght.ttf</code>
            </td>
          </tr>
          <tr>
            <td>Regras para agentes</td>
            <td>
              skill <code>brand-guidelines</code> e{" "}
              <code>.agents/knowledge/project-brand-manual.md</code>
            </td>
          </tr>
          <tr>
            <td>Idioma do código</td>
            <td>
              en_US, inclusive valores de props (
              <code>.agents/knowledge/code-language.md</code>)
            </td>
          </tr>
        </tbody>
      </table>
    </Section>
  );
}
