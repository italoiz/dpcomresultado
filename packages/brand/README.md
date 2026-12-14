# @repo/brand

The **DP com Resultado** brand in code: tokens, every version of the Eixo d|p logo (SVG files and a React component) and the Manrope font. Everything that carries the brand (landing page, internal dashboards, decks, creatives) comes from here, so no hex value, font or logo is ever copied by hand.

Usage rules (which version to use where, colors, tone of voice) live in `.agents/knowledge/project-brand-manual.md` and in the `brand-guidelines` skill. Like all code in this repo, this package is written in en_US (see `.agents/knowledge/code-language.md`); brand content (name, descriptor, headline) stays in pt-BR.

## What's inside

| Path                                           | What it is                                                                                                                                                               |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `src/tokens.ts` (`@repo/brand/tokens`)         | Name, descriptor, "Noite e cobre" palette, copper gradient, font, type scale, logo tones, minimum sizes, formats                                                         |
| `src/components/logo.tsx` (`@repo/brand/logo`) | `<Logo />`: every logo version as inline SVG                                                                                                                             |
| `src/logo-paths.ts`                            | Symbol and wordmark shapes, **generated** from the SVGs (do not edit by hand)                                                                                            |
| `src/contrast.ts`                              | `contrastRatio(a, b)` to check legibility (WCAG)                                                                                                                         |
| `assets/logos/*.svg`                           | The 30 final logo files, transparent background, ready for print and social media                                                                                        |
| `assets/fonts/Manrope-wght.ttf`                | Variable Manrope (100 to 800), OFL license next to it                                                                                                                    |
| `dist/tokens.css` / `dist/tokens.json`         | Generated at build time: CSS variables (`--dpcr-*`) and JSON for HTML, slides and scripts                                                                                |
| `dist/brand-book.html`                         | Generated at build time: the brand manual as one self-contained page (logo, palette, type, voice, formats), rendered from `src/book` with the same tokens and `<Logo />` |
| `src/book/`                                    | Source of the brand book (React, rendered to static HTML by `scripts/build-book.mjs`)                                                                                    |

## `<Logo />`

```tsx
import { Logo } from "@repo/brand/logo";

<Logo />                                         // horizontal, positive, with descriptor (default)
<Logo tone="negative" height={48} />             // on Azul Noite
<Logo descriptor={false} width={180} />          // below 260 px wide
<Logo layout="vertical" tone="negative" shine /> // vertical with shine on the p
<Logo layout="symbol" width={32} />              // symbol alone (only where the name already shows next to it)
<Logo layout="avatar" shine />                   // profile picture
<Logo tone="mono" monoColor="white" />           // single color: navy, white or black
```

| Prop               | Values                                                         | Default              |
| ------------------ | -------------------------------------------------------------- | -------------------- |
| `layout`           | `horizontal`, `vertical`, `symbol`, `avatar`                   | `horizontal`         |
| `tone`             | `positive` (light background), `negative` (Azul Noite), `mono` | `positive`           |
| `descriptor`       | horizontal only                                                | `true`               |
| `monoColor`        | `navy`, `white`, `black` (only with `mono`)                    | `navy`               |
| `shine`            | copper gradient on the p; ignored on `mono`                    | `false`              |
| `height` / `width` | px; the other side follows the proportion                      | `height={40}`        |
| `title`            | screen reader text; `null` = decorative                        | `"DP com Resultado"` |

There is deliberately no free color prop: the logo only exists in the combinations from the manual.

## SVG files

Name: `eixo-<version>-<tone>[-brilho].svg`. File names keep the Portuguese names used in the brand manual and in the files already delivered, so they don't match the prop values one to one:

| File part                  | `<Logo />` equivalent                      |
| -------------------------- | ------------------------------------------ |
| `horizontal`               | `layout="horizontal"`                      |
| `horizontal-sem-descritor` | `layout="horizontal" descriptor={false}`   |
| `vertical`                 | `layout="vertical"`                        |
| `simbolo`                  | `layout="symbol"`                          |
| `avatar-instagram`         | `layout="avatar"`                          |
| `positivo` / `negativo`    | `tone="positive"` / `tone="negative"`      |
| `mono-noite/branco/preto`  | `tone="mono" monoColor="navy/white/black"` |
| `-brilho`                  | `shine`                                    |

Negative files and `mono-branco` have light letters on a transparent background: place them on Azul Noite (or on copper or a dark photo, for mono white).

In a Next.js app, copy what you use into `public/brand/`, or import the file through the package (`@repo/brand/assets/logos/eixo-simbolo-positivo.svg`).

## Using it in an app

```jsonc
// the app's package.json
"dependencies": { "@repo/brand": "workspace:*" }
```

The package compiles to `dist/` (like `@repo/ui`); Turbo builds it before the app because of `dependsOn: ["^build"]`. In plain HTML or a deck, use `dist/tokens.css` and the font in `assets/fonts/`.

## Brand book

`pnpm --filter @repo/brand build` writes `dist/brand-book.html`: one HTML file with the font inlined and no external requests, so it opens offline and can be sent as is. It is generated from the tokens, so a token change shows up there on the next build. To change its text or layout, edit `src/book/` (copy in pt-BR, code in en_US). `src/book/render.test.tsx` checks that it stays self-contained and lists every color, format and minimum size.

## Commands

```sh
pnpm --filter @repo/brand build                # tsc + tokens.css/json
pnpm --filter @repo/brand test                 # vitest
pnpm --filter @repo/brand generate:logo-paths  # after replacing an SVG in assets/logos
```

The tests lock three things: `COLORS` equal to the Tailwind theme (`packages/tailwind-config/shared-styles.css`), `logo-paths.ts` equal to the SVGs, and the minimum contrast of the manual's combinations.
