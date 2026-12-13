# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Landing page for **DP com Resultado** (gestão de Departamento Pessoal para pequenas e médias empresas em Petrolina - PE e Juazeiro - BA). The site content and copy are in Brazilian Portuguese. The project follows Compound Engineering principles (see `.agents/knowledge/compound-engineering.md`).

pnpm + Turborepo monorepo, same structure as the `italoiz/jessicaps` repo (scaffolded from the `create-turbo` `with-tailwind` example). Node >= 24, pnpm 12.

## Knowledge Base

Base de conhecimento durável do projeto (manual da marca, estratégia de funil, patterns e pitfalls). O índice completo fica em `.agents/knowledge/MEMORY.md` e é carregado abaixo via import. Ao adicionar um novo knowledge, atualize apenas o `.agents/knowledge/MEMORY.md`. Não é preciso editar este CLAUDE.md.

@.agents/knowledge/MEMORY.md

Qualquer decisão visual (cores, fontes, uso do logo) ou de copy deve seguir `.agents/knowledge/project-brand-manual.md`. Páginas novas devem seguir `.agents/knowledge/project-funil.md` (WhatsApp como saída única, SEO/GEO). Os arquivos brutos da marca ficam em `.scratchpad/branding/`, que está no `.gitignore`. Copie para `public/` o que for usado no app.

Skills autoritativas ficam em `.agents/skills/<name>/SKILL.md`, com symlink em `.claude/skills/`, e devem ser listadas aqui com uma linha dizendo quando consultá-las. Ainda não há nenhuma.

## Workspaces

- `apps/landing-page`: the DP com Resultado landing page (currently an "em construção" page), Next.js 16 App Router, dev server on port **3001**
- `packages/ui` (`@repo/ui`): shared React components, compiled to `dist/`
- `packages/tailwind-config` (`@repo/tailwind-config`): shared Tailwind v4 theme (`shared-styles.css`) and PostCSS config
- `packages/eslint-config`, `packages/typescript-config`: shared flat ESLint configs and tsconfigs

## Commands

Run from the repo root (Turbo fans out to all workspaces):

```sh
pnpm install
pnpm dev           # all apps + ui watchers
pnpm build
pnpm lint          # eslint --max-warnings 0 (warnings fail)
pnpm check-types   # apps: next typegen && tsc --noEmit
pnpm format        # prettier (with tailwind plugin) on ts/tsx/md
```

Target one workspace with a filter, e.g. `pnpm turbo dev --filter=landing-page` or `pnpm --filter @repo/ui build`.

There is no test setup.

## Architecture notes

- **Apps consume `@repo/ui` from its build output, not source.** `packages/ui/package.json` exports `./*` → `dist/*.js` and `./styles.css` → `dist/index.css`, and the apps' `next.config.ts` has no `transpilePackages`. So `packages/ui` must be built (`build:components` via `tsc`, `build:styles` via the Tailwind CLI) before apps can resolve it. Turbo handles this through `dependsOn: ["^build"]`, and `pnpm dev` runs the `dev:styles`/`dev:components` watchers alongside the apps (`packages/ui/turbo.json`). New components go in `packages/ui/src/<name>.tsx` and are imported as `@repo/ui/<name>`.
- **Tailwind class prefixing:** `packages/ui/src/styles.css` uses `@import "tailwindcss" prefix(ui);`, so every Tailwind class inside `packages/ui` must use the `ui:` prefix (e.g. `ui:rounded-lg`). App code uses unprefixed classes.
- **Shared theme:** design tokens live in the `@theme` block of `packages/tailwind-config/shared-styles.css`, which both the ui package and each app's `app/globals.css` import. The "Noite e cobre" palette is there as `noite`, `card-escuro`, `cobre`, `cobre-claro`, `cobre-texto`, `ardosia`, `ardosia-clara`, `areia`, `linho` (e.g. `bg-noite`, `text-cobre-claro`). An app that uses `@repo/ui` components must import `@repo/ui/styles.css` in its root `layout.tsx` before its own `globals.css` (`landing-page` doesn't use ui components yet).
- **Brand font in `landing-page`:** Manrope is self-hosted as a variable woff2 (`app/fonts/`, from `@fontsource-variable/manrope`, OFL) and loads through `next/font/local` in `app/layout.tsx`, mapped to `font-sans` in `app/globals.css`. Don't switch to `next/font/google`, so the build never depends on fonts.googleapis.com. Logo files go in `public/brand/`. The page is dark (Azul Noite), so the logo is the `negativo` version; on Azul Noite, copper accents use `cobre-claro` (per the manual), and body text uses `areia`/`ardosia-clara`.
- The app sets `typescript.ignoreBuildErrors: true` in `next.config.ts`, so `next build` won't catch type errors. Run `pnpm check-types` for that.
- **SEO/GEO in `landing-page`:** `lib/site.ts` is the single source for URL (`https://dpcomresultado.com.br`, overridable with `NEXT_PUBLIC_SITE_URL`), title, headline, description, services, contact (WhatsApp/e-mail, still `null` placeholders) and `sameAs` profiles. It feeds the metadata in `app/layout.tsx`, the JSON-LD (`lib/structured-data.ts`, `ProfessionalService`, rendered in `app/page.tsx`), `app/robots.ts` (search and AI crawlers explicitly allowed), `app/sitemap.ts` (add every new route to its `routes` list), `app/manifest.ts`, `app/icon.svg`, `app/apple-icon.tsx` and `app/opengraph-image.tsx`. `public/llms.txt` is static, so update it by hand when the offer changes. The alias domain `www.dpcomresultado.com.br` redirects to the canonical host in `next.config.ts`. `opengraph-image.tsx` needs static `.woff` fonts (in `assets/og/`), since satori can't read woff2 or variable fonts.
- **WhatsApp CTA:** every call to action goes through `whatsappUrl(mensagem)` in `lib/whatsapp.ts`, with a prefilled message that says where the visitor came from (e.g. "Vim pelo artigo da 6x1"). It returns `null` while `site.whatsapp` is not set, and the page hides the button.
- **Analytics (PostHog) in `landing-page`:** initialized in `instrumentation-client.ts` only when `NEXT_PUBLIC_POSTHOG_KEY` is set (see `apps/landing-page/.env.example`; region via `NEXT_PUBLIC_POSTHOG_REGION`, `us` or `eu`). Events go through a first-party proxy at `/ingest` (rewrites in `next.config.ts`, hosts in `lib/posthog.ts`). It runs cookieless (`persistence: "memory"`) with session recording off, so no consent banner is needed. Don't turn on cookies or recordings without adding consent and a privacy policy (LGPD). New `NEXT_PUBLIC_*` vars must be added to `tasks.build.env` in `turbo.json`, or Turbo's strict env mode hides them from the build.
