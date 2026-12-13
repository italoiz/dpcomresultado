# @repo/brand

A marca da **DP com Resultado** em código: tokens, todas as versões do logo Eixo d|p (SVG e componente React) e a fonte Manrope. Tudo que leva a marca (landing page, dashboards internos, apresentações, criativos) sai daqui, para não haver hex, fonte ou logo copiado à mão.

As regras de uso (quando usar cada versão, cores, tom de voz) estão em `.agents/knowledge/project-brand-manual.md` e na skill `brand-guidelines`.

## O que tem aqui

| Caminho                                        | O que é                                                                                                                     |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `src/tokens.ts` (`@repo/brand/tokens`)         | Nome, descritor, paleta "Noite e cobre", degradê cobre, fonte, escala tipográfica, tons do logo, tamanhos mínimos, formatos |
| `src/components/logo.tsx` (`@repo/brand/logo`) | `<Logo />`: todas as versões do logo como SVG inline                                                                        |
| `src/logo-paths.ts`                            | Desenho do símbolo e do nome, **gerado** a partir dos SVGs (não edite à mão)                                                |
| `src/contrast.ts`                              | `contrastRatio(a, b)` para conferir legibilidade (WCAG)                                                                     |
| `assets/logos/*.svg`                           | Os 30 arquivos finais do logo, fundo transparente, prontos para gráfica e redes                                             |
| `assets/fonts/Manrope-wght.ttf`                | Manrope variável (100 a 800), licença OFL ao lado                                                                           |
| `dist/tokens.css` / `dist/tokens.json`         | Gerados no build: variáveis CSS (`--dpcr-*`) e JSON para HTML, slides e scripts                                             |

## `<Logo />`

```tsx
import { Logo } from "@repo/brand/logo";

<Logo />                                         // horizontal, positivo, com descritor (padrão)
<Logo tone="negativo" height={48} />             // sobre o Azul Noite
<Logo descriptor={false} width={180} />          // abaixo de 260 px de largura
<Logo layout="vertical" tone="negativo" shine /> // vertical com brilho no p
<Logo layout="simbolo" width={32} />             // símbolo sozinho (só onde o nome já aparece ao lado)
<Logo layout="avatar" shine />                   // foto de perfil
<Logo tone="mono" monoColor="branco" />          // uma cor: noite, branco ou preto
```

| Prop               | Valores                                                   | Padrão               |
| ------------------ | --------------------------------------------------------- | -------------------- |
| `layout`           | `horizontal`, `vertical`, `simbolo`, `avatar`             | `horizontal`         |
| `tone`             | `positivo` (fundo claro), `negativo` (Azul Noite), `mono` | `positivo`           |
| `descriptor`       | só no horizontal                                          | `true`               |
| `monoColor`        | `noite`, `branco`, `preto` (só com `mono`)                | `noite`              |
| `shine`            | degradê cobre no p; ignorado em `mono`                    | `false`              |
| `height` / `width` | px; o outro lado sai da proporção                         | `height={40}`        |
| `title`            | texto para leitor de tela; `null` = decorativo            | `"DP com Resultado"` |

Não há prop de cor livre de propósito: o logo só existe nas combinações do manual.

## Arquivos SVG

Nome: `eixo-<versão>-<tom>[-brilho].svg`.

- Versões: `horizontal`, `horizontal-sem-descritor`, `vertical`, `simbolo`, `avatar-instagram`.
- Tons: `positivo`, `negativo`, `mono-noite`, `mono-branco`, `mono-preto`; `-brilho` usa o degradê cobre no p.
- Os negativos e o `mono-branco` têm letras claras e fundo transparente: coloque-os sobre o Azul Noite (ou cobre/foto escura, no caso do mono branco).

Num app Next.js, copie para `public/brand/` o que for usado, ou importe o arquivo pelo pacote (`@repo/brand/assets/logos/eixo-simbolo-positivo.svg`).

## Usar em um app

```jsonc
// package.json do app
"dependencies": { "@repo/brand": "workspace:*" }
```

O pacote é compilado para `dist/` (como o `@repo/ui`); o Turbo roda o build antes do app por causa do `dependsOn: ["^build"]`. Em HTML puro ou num deck, use `dist/tokens.css` e a fonte de `assets/fonts/`.

## Comandos

```sh
pnpm --filter @repo/brand build                # tsc + tokens.css/json
pnpm --filter @repo/brand test                 # vitest
pnpm --filter @repo/brand generate:logo-paths  # após trocar um SVG em assets/logos
```

Os testes travam três coisas: `COLORS` igual ao tema Tailwind (`packages/tailwind-config/shared-styles.css`), `logo-paths.ts` igual aos SVGs e o contraste mínimo das combinações do manual.
