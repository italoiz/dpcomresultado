# Manual da Marca · DP com Resultado (resumo para o código)

Fonte: "Manual de Marca - DP com Resultado (v1)" e o kit `manual-marca/kit/` (brand-tokens.json, logo-defs.svg). Os arquivos brutos ficam fora do repo, em `.scratchpad/branding/` (no `.gitignore`). Copie para `apps/landing-page/public/brand/` só o que o app usar.

## Logo: Eixo d|p

- Lê-se "dp com Resultado". Símbolo: um **d** e um **p** espelhados em torno de um eixo vertical. O **d** fica na cor do texto; o **p** em cobre.
- Descritor: **Gestão de Departamento Pessoal**.
- Versões: horizontal (com e sem descritor), vertical, símbolo isolado, avatar do Instagram.
- Cores: positivo (fundo claro), negativo (Azul Noite), mono branco, mono noite, mono preto. A variação `-brilho` usa o degradê cobre no p.
- Arquivos no app (`public/brand/`): `eixo-vertical-negativo-brilho.svg` (hero), `eixo-horizontal-negativo.svg` (imagem OG), `eixo-horizontal-positivo.svg` e `eixo-simbolo-negativo.svg`. O retângulo de fundo e os metadados C2PA dos SVGs originais foram removidos para o logo ficar transparente.
- Caminhos do símbolo (viewBox `-51 -44 102 88`), usados em `app/icon.svg` e `app/apple-icon.tsx`:
  - d: `M-15 -44H-3V24H-15V20.785A24 24 0 1 1 -15 -20.785ZM-39 0A12 12 0 1 0 -15 0A12 12 0 1 0 -39 0Z`
  - p: `M15 44H3V-24H15V-20.785A24 24 0 1 1 15 20.785ZM39 0A12 12 0 1 0 15 0A12 12 0 1 0 39 0Z`

## Paleta "Noite e cobre"

| Token Tailwind  | Nome          | HEX       |
| --------------- | ------------- | --------- |
| `noite`         | Azul Noite    | `#0A1628` |
| `card-escuro`   | Card escuro   | `#14233A` |
| `cobre`         | Cobre         | `#A86A3D` |
| `cobre-claro`   | Cobre Claro   | `#D29A6C` |
| `cobre-texto`   | Cobre Texto   | `#8A5530` |
| `ardosia`       | Ardósia       | `#4A4F5A` |
| `ardosia-clara` | Ardósia Clara | `#C2C8D2` |
| `areia`         | Areia         | `#EDE4D8` |
| `linho`         | Linho         | `#F6F1EA` |

Regras de cor:

- Fundo padrão Linho; Azul Noite para capas e peças escuras.
- Cobre só em **um** destaque por peça e no p do símbolo.
- Sobre o Azul Noite, use Cobre Claro.
- Texto cobre pequeno em fundo claro: Cobre Texto.
- Degradê cobre (opcional, só no p, só em tela e grande). Claro: `#7E4A27 → #B97C4B → #E0AE80 → #9A5F35`. Escuro: `#A86A3D → #E2AC7C → #F6D2AC → #C38552`.

## Tipografia

- **Manrope** (400, 500, 600, 700, 800). No app: variável auto-hospedada em `app/fonts/manrope-latin-wght-normal.woff2`; para a imagem OG, woff estáticos em `assets/og/`.

## Tom de voz

- Firme, claro, do lado do dono da empresa. Arquétipos: Governante (70%) + Sábio (30%).
- Sem juridiquês, sem "alavancar" ou "transformar". No máximo 1 emoji por peça.
- Fale a língua do dono de empresa: prazo, custo, risco, multa, "sem susto no fim do mês".
