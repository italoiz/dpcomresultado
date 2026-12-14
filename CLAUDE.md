# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Landing page for **DP com Resultado** (gestão de Departamento Pessoal para pequenas e médias empresas em Petrolina - PE e Juazeiro - BA). The site content and copy are in Brazilian Portuguese. The project follows Compound Engineering principles (see `.agents/knowledge/compound-engineering.md`).

pnpm + Turborepo monorepo, same structure as the `italoiz/jessicaps` repo (scaffolded from the `create-turbo` `with-tailwind` example). Node >= 24, pnpm 12.

## Knowledge Base

Base de conhecimento durável do projeto: visão geral do negócio, manual da marca, posicionamento e arquétipos, tom de voz, tamanho de mercado, concorrentes, ICP e personas (ainda hipóteses), funil, referências e processo. O índice completo fica em `.agents/knowledge/MEMORY.md` e é carregado abaixo via import. Ao adicionar um novo knowledge, atualize apenas o `.agents/knowledge/MEMORY.md`. Não é preciso editar este CLAUDE.md.

@.agents/knowledge/MEMORY.md

Comece por `.agents/knowledge/project-overview.md`. Qualquer decisão visual (cores, fontes, uso do logo) ou de copy deve seguir a skill `brand-guidelines` e os knowledges `project-brand-manual.md` e `project-voice-tone.md`; quem é o público está em `project-icp-personas.md`. Páginas novas devem seguir `.agents/knowledge/project-funil.md` (WhatsApp como saída única, SEO/GEO). **Tokens, logos e fonte vêm de `packages/brand` (`@repo/brand`)**: nunca copie hex, fonte ou desenho do logo. Material bruto fora do repo (PDFs dos decks) fica em `.scratchpad/branding/`, que está no `.gitignore`.

## Skills

Skills autoritativas ficam em `.agents/skills/<name>/SKILL.md`, com symlink em `.claude/skills/`. Toda skill nova entra nesta lista com uma linha dizendo quando consultá-la.

- `brand-guidelines`: antes de desenhar, animar ou escrever copy para qualquer peça com a marca (site, dashboard, deck, post, criativo, proposta).
- `commit-conventions`: antes de escrever um commit ou o título de um PR.
- `issue-writing`: ao abrir, escrever ou revisar uma issue no GitHub.
- `test-patterns`: ao criar ou refatorar testes.

## Workspaces

- `apps/landing-page`: the DP com Resultado landing page (currently an "em construção" page), Next.js 16 App Router, dev server on port **3001**
- `packages/brand` (`@repo/brand`): the brand in code: tokens (`src/tokens.ts`), the 30 official logo SVGs (`assets/logos/`), the `<Logo />` component, the Manrope font, generated `tokens.css`/`tokens.json` and the brand book `dist/brand-book.html` (self-contained HTML manual rendered from `src/book/`); compiled to `dist/`, tested with Vitest
- `packages/ui` (`@repo/ui`): shared React components, compiled to `dist/`
- `packages/tailwind-config` (`@repo/tailwind-config`): shared Tailwind v4 theme (`shared-styles.css`) and PostCSS config
- `packages/eslint-config`, `packages/typescript-config`: shared flat ESLint configs and tsconfigs

## Code language

All code is en_US: prop names **and prop values** (`<Logo layout="symbol" />`, never `"simbolo"`), variables, comments, JSDoc, package READMEs and developer-facing errors. Visitor-facing copy stays pt-BR, and so do the brand palette token names (`noite`, `cobre`...) and the delivered logo file names. Details in `.agents/knowledge/code-language.md`.

## Commands

Run from the repo root (Turbo fans out to all workspaces):

```sh
pnpm install
pnpm dev           # all apps + ui watchers
pnpm build
pnpm lint          # eslint --max-warnings 0 (warnings fail)
pnpm check-types   # apps: next typegen && tsc --noEmit
pnpm test          # vitest (packages/brand)
pnpm format        # prettier (with tailwind plugin) on ts/tsx/md
```

Target one workspace with a filter, e.g. `pnpm turbo dev --filter=landing-page` or `pnpm --filter @repo/ui build`.

Tests use Vitest, colocated next to the source (`*.test.ts(x)`), following the `test-patterns` skill. Only `packages/brand` has tests so far.

## Architecture notes

- **Apps consume `@repo/ui` from its build output, not source.** `packages/ui/package.json` exports `./*` → `dist/*.js` and `./styles.css` → `dist/index.css`, and the apps' `next.config.ts` has no `transpilePackages`. So `packages/ui` must be built (`build:components` via `tsc`, `build:styles` via the Tailwind CLI) before apps can resolve it. Turbo handles this through `dependsOn: ["^build"]`, and `pnpm dev` runs the `dev:styles`/`dev:components` watchers alongside the apps (`packages/ui/turbo.json`). New components go in `packages/ui/src/<name>.tsx` and are imported as `@repo/ui/<name>`.
- **Tailwind class prefixing:** `packages/ui/src/styles.css` uses `@import "tailwindcss" prefix(ui);`, so every Tailwind class inside `packages/ui` must use the `ui:` prefix (e.g. `ui:rounded-lg`). App code uses unprefixed classes.
- **Brand package:** `@repo/brand` follows the same build-output model as `@repo/ui` (exports point at `dist/`). `<Logo layout tone descriptor monoColor shine />` renders every approved logo version inline; there is deliberately no free color prop. `src/logo-paths.ts` is generated from `assets/logos/*.svg` (`pnpm --filter @repo/brand generate:logo-paths`) and test-locked to them. `src/tokens.test.ts` fails if `COLORS` and the Tailwind `@theme` drift, so change both in the same PR.
- **Shared theme:** design tokens live in the `@theme` block of `packages/tailwind-config/shared-styles.css`, which both the ui package and each app's `app/globals.css` import. The "Noite e cobre" palette is there as `noite`, `card-escuro`, `cobre`, `cobre-claro`, `cobre-texto`, `ardosia`, `ardosia-clara`, `areia`, `linho` (e.g. `bg-noite`, `text-cobre-claro`). An app that uses `@repo/ui` components must import `@repo/ui/styles.css` in its root `layout.tsx` before its own `globals.css` (`landing-page` doesn't use ui components yet).
- **Brand font in `landing-page`:** Manrope is self-hosted as a variable woff2 (`app/fonts/`, from `@fontsource-variable/manrope`, OFL) and loads through `next/font/local` in `app/layout.tsx`, mapped to `font-sans` in `app/globals.css`. Don't switch to `next/font/google`, so the build never depends on fonts.googleapis.com. Logo files go in `public/brand/`, copied from `packages/brand/assets/logos/` (or render `<Logo />` from `@repo/brand/logo` once the app depends on it). The page is dark (Azul Noite), so the logo is the negative version (`negativo` SVG files, `tone="negative"`); on Azul Noite, copper accents use `cobre-claro` (per the manual), and body text uses `areia`/`ardosia-clara`.
- The app sets `typescript.ignoreBuildErrors: true` in `next.config.ts`, so `next build` won't catch type errors. Run `pnpm check-types` for that.
- **SEO/GEO in `landing-page`:** `lib/site.ts` is the single source for URL (`https://dpcomresultado.com.br`, overridable with `NEXT_PUBLIC_SITE_URL`), title, headline, description, services, contact (WhatsApp/e-mail, still `null` placeholders) and `sameAs` profiles. It feeds the metadata in `app/layout.tsx`, the JSON-LD (`lib/structured-data.ts`, `ProfessionalService`, rendered in `app/page.tsx`), `app/robots.ts` (search and AI crawlers explicitly allowed), `app/sitemap.ts` (add every new route to its `routes` list), `app/manifest.ts`, `app/icon.svg`, `app/apple-icon.tsx` and `app/opengraph-image.tsx`. `public/llms.txt` is static, so update it by hand when the offer changes. The alias domain `www.dpcomresultado.com.br` redirects to the canonical host in `next.config.ts`. `opengraph-image.tsx` needs static `.woff` fonts (in `assets/og/`), since satori can't read woff2 or variable fonts.
- **WhatsApp CTA:** every call to action goes through `whatsappUrl(mensagem)` in `lib/whatsapp.ts`, with a prefilled message that says where the visitor came from (e.g. "Vim pelo artigo da 6x1"). It returns `null` while `site.whatsapp` is not set, and the page hides the button.
- **Analytics (PostHog) in `landing-page`:** initialized in `instrumentation-client.ts` only when `NEXT_PUBLIC_POSTHOG_KEY` is set (see `apps/landing-page/.env.example`; region via `NEXT_PUBLIC_POSTHOG_REGION`, `us` or `eu`). Events go through a first-party proxy at `/ingest` (rewrites in `next.config.ts`, hosts in `lib/posthog.ts`). It runs cookieless (`persistence: "memory"`) with session recording off, so no consent banner is needed. Don't turn on cookies or recordings without adding consent and a privacy policy (LGPD). New `NEXT_PUBLIC_*` vars must be added to `tasks.build.env` in `turbo.json`, or Turbo's strict env mode hides them from the build.
