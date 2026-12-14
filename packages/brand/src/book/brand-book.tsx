import { Logo } from "../components/logo.js";
import { BRAND } from "../tokens.js";
import { ApplicationsSection } from "./sections/applications-section.js";
import { ConceptSection } from "./sections/concept-section.js";
import { DevelopersSection } from "./sections/developers-section.js";
import { LogoSection } from "./sections/logo-section.js";
import { PaletteSection } from "./sections/palette-section.js";
import { TypographySection } from "./sections/typography-section.js";
import { VoiceSection } from "./sections/voice-section.js";
import { BOOK_CSS } from "./styles.js";

const NAV = [
  ["conceito", "Conceito"],
  ["logo", "Logo"],
  ["paleta", "Paleta"],
  ["tipografia", "Tipografia"],
  ["voz", "Voz e tom"],
  ["aplicacoes", "Aplicações"],
  ["codigo", "No código"],
] as const;

export interface BrandBookProps {
  /** `@font-face` rules with the font inlined (see `render.tsx`). */
  fontFaces: string;
}

/** The whole brand manual as one page, built from the brand tokens. */
export function BrandBook({ fontFaces }: BrandBookProps) {
  return (
    <html lang="pt-BR">
      <head>
        <meta charSet="utf-8" />
        <meta content="width=device-width, initial-scale=1" name="viewport" />
        <title>{`Manual da marca · ${BRAND.name}`}</title>
        <style dangerouslySetInnerHTML={{ __html: fontFaces + BOOK_CSS }} />
      </head>
      <body>
        <header className="cover">
          <div className="wrap">
            <Logo height={56} tone="negative" />
            <h1 style={{ marginTop: 40 }}>Manual da marca</h1>
            <p>
              Conceito, logo, cores, tipografia, voz e aplicações da{" "}
              {BRAND.name}, gerados dos mesmos tokens que o site e os materiais
              usam. Na dúvida, siga o que está aqui.
            </p>
            <p className="signature">{BRAND.signature}</p>
            <nav>
              {NAV.map(([id, label]) => (
                <a href={`#${id}`} key={id}>
                  {label}
                </a>
              ))}
            </nav>
          </div>
        </header>
        <main className="wrap">
          <ConceptSection />
          <LogoSection />
          <PaletteSection />
          <TypographySection />
          <VoiceSection />
          <ApplicationsSection />
          <DevelopersSection />
          <footer>
            Gerado por packages/brand (pnpm --filter @repo/brand build). Não
            edite este arquivo: altere os tokens ou o livro em src/book e gere
            de novo.
          </footer>
        </main>
      </body>
    </html>
  );
}
