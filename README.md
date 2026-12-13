# DP com Resultado

Site da **DP com Resultado**, gestão de Departamento Pessoal em Petrolina e Juazeiro.

Monorepo pnpm + Turborepo, com a mesma estrutura do repositório `jessicaps`.

## Workspaces

- `apps/landing-page`: site em [Next.js](https://nextjs.org/) 16 com [Tailwind CSS](https://tailwindcss.com/) 4 (hoje, a página "em construção")
- `packages/brand`: a marca em código: tokens, os 30 SVGs do logo, o componente `<Logo />` e a fonte Manrope (veja o [README do pacote](packages/brand/README.md))
- `packages/ui`: componentes React compartilhados
- `packages/tailwind-config`: tema compartilhado (paleta "Noite e cobre") e configuração do PostCSS
- `packages/eslint-config` e `packages/typescript-config`: configurações compartilhadas

## Rodando

Requer Node 24+ e pnpm 12.

```sh
pnpm install
pnpm dev          # http://localhost:3001
pnpm build
pnpm lint
pnpm check-types
pnpm test         # vitest (hoje, em packages/brand)
```

Variáveis de ambiente do site em `apps/landing-page/.env.example`.

Detalhes de arquitetura, marca e SEO/GEO estão em `CLAUDE.md` e em `.agents/knowledge/`.
