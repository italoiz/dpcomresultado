---
name: brand-guidelines
description: Regras autoritativas da marca DP com Resultado para qualquer peça com a marca (landing page, dashboard interno, apresentação, post e reels de Instagram/TikTok, proposta, e-mail, papelaria). Diz onde ficam tokens, logos e fonte (packages/brand), paleta e contraste, uso do logo, tipografia, tom de voz em pt-BR, formatos e o fluxo para criar uma peça. Consultar ANTES de desenhar, animar ou escrever copy para qualquer coisa que leve a marca.
---

# Brand guidelines · DP com Resultado

A marca vive em código, em `packages/brand` (`@repo/brand`). Este arquivo é a versão curta e checável para agentes; o porquê de cada regra está em `.agents/knowledge/project-brand-manual.md`, `project-positioning.md` e `project-voice-tone.md`.

**Nunca copie um hex, o nome de uma fonte ou o desenho do logo para um lugar novo.** Importe:

| Precisa de                                                            | Fonte                                                                                        |
| --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Cores, degradê, fonte, escala tipográfica, tamanhos mínimos, formatos | `packages/brand/src/tokens.ts` (`@repo/brand/tokens`)                                        |
| Logo em React (todas as versões)                                      | `<Logo />` em `@repo/brand/logo`                                                             |
| Logo como arquivo (redes, gráfica, decks em HTML)                     | `packages/brand/assets/logos/eixo-*.svg`                                                     |
| Fonte Manrope                                                         | `packages/brand/assets/fonts/Manrope-wght.ttf` (OFL)                                         |
| Manual completo para ver (brand book)                                 | `packages/brand/dist/brand-book.html` (gerado no build, fonte em `packages/brand/src/book/`) |
| Variáveis CSS / JSON para HTML puro, slides, scripts                  | `@repo/brand/tokens.css`, `@repo/brand/tokens.json` (gerados no build)                       |
| Classes Tailwind (`bg-noite`, `text-cobre-claro`...)                  | `packages/tailwind-config/shared-styles.css`                                                 |
| Conferir contraste                                                    | `contrastRatio` em `@repo/brand/contrast`                                                    |

`tokens.test.ts` falha se o tema Tailwind e `COLORS` se desencontrarem: mude os dois no mesmo PR. Trocou um SVG em `assets/logos`? Rode `pnpm --filter @repo/brand generate:logo-paths`.

## Regra 1: paleta "Noite e cobre"

- Fundo padrão **Linho** (`#F6F1EA`); **Azul Noite** (`#0A1628`) para capas e peças escuras. Areia para alternar fundos e cards. Proporção típica: Noite 50%, Linho 30%, Areia 10%, Cobre 6%.
- **Cobre só em um destaque por peça** e no p do símbolo. Nunca uma segunda cor de destaque.
- Sobre o Azul Noite, o cobre é sempre **Cobre Claro** (`cobre-claro`).
- Texto cobre pequeno em fundo claro: **Cobre Texto** (`cobre-texto`). O Cobre normal sobre Linho dá 3,9:1: só título grande e símbolo.
- Texto de apoio: Ardósia em fundo claro, Ardósia Clara no escuro. Texto corrido sempre ≥ 4,5:1.
- Nada de branco puro como fundo de peça, nada de dourado metálico, nada de cor fora da paleta.

## Regra 2: logo Eixo d|p

- Use `<Logo />` ou os SVGs. Props: `layout` (`horizontal` | `vertical` | `symbol` | `avatar`), `tone` (`positive` | `negative` | `mono`), `descriptor`, `monoColor` (`navy` | `white` | `black`), `shine`, `height`/`width`, `title`.
- `positivo` em fundo claro; `negativo` sobre Azul Noite; `mono` para carimbo, bordado, nota fiscal ou sobre cobre/foto.
- O logo se lê **"dp com Resultado"**: nunca escreva "DP" ao lado do símbolo. Em texto corrido, a marca é sempre "DP com Resultado".
- Tamanho mínimo (largura): horizontal com descritor 260 px; sem descritor 140 px; vertical 160 px; símbolo 16 px. Abaixo disso, troque de versão.
- Símbolo sozinho só onde o nome já aparece ao lado (avatar com o nome do perfil, favicon).
- Área de proteção de meio bojo (os SVGs já trazem a margem).
- Proibido: distorcer, girar o símbolo, trocar as cores do d e do p, abrir/fechar o vão do eixo, sombra, contorno, fundo sem contraste.
- **Brilho** (`shine`, arquivos `-brilho`): opcional, só no p, só em tela e acima de 48 px, um degradê por peça. Padrão é o cobre fosco. No impresso, hot stamping cobre.

## Regra 3: tipografia

- **Manrope** para tudo (fallback Arial). Na landing: `next/font/local` com o woff2 auto-hospedado, nunca Google Fonts.
- Arte de Instagram 1080 px: título 800 / 88 a 104 px, subtítulo 700 / 44 a 52, apoio 500 / 36 a 40, rótulo/@/fonte 600 / 28 a 32 (`TYPE_SCALE_SOCIAL`).
- Título em até 3 linhas, alinhado à esquerda, números sempre em ExtraBold, nenhuma frase inteira em caixa alta.

## Regra 4: voz e tom (pt-BR)

- **Firme, claro e do lado do dono.** Arquétipos: Governante (70%, ordem e previsibilidade) + Sábio (30%, explica com a conta feita).
- "Você" é sempre o **dono da pequena empresa**, nunca o trabalhador. Trabalhador pessoa física e MEI sem funcionário estão fora do público.
- Um assunto por peça; termine com uma ação (WhatsApp, comentar uma palavra, salvar).
- **Só fatos verificáveis, conferidos no dia de publicar**: todo prazo, multa e artigo com fonte no rodapé. Nada de depoimento, cliente ou número de resultado inventado.
- Trocar sigla por dinheiro: multa, processo, hora extra, custo. Explique "eSocial", "S-2206" quando forem inevitáveis.
- Usa: em dia, sob controle, previsível, prazo, custo real, passo a passo, sem susto no fim do mês. Evita: alavancar, transformar, soluções completas, coração da empresa, juridiquês, "fique tranquilo".
- No máximo 1 emoji por peça (nenhum dentro de arte ou vídeo). **Sem travessão (—) em texto público.** Rode `/humanizer` ou `/avoid-ai-writing` no texto final, e `/copywriting` ou `/marketing-psychology` para o argumento, se disponíveis.
- Material para a cliente (não técnica): linguagem simples, sem "px", "favicon", "SEO" sem explicação.

## Regra 5: formatos

`FORMATS` em `tokens.ts` é a referência: feed 4:5 `1080×1350`, quadrado `1080×1080`, vertical (Stories, Reels, TikTok) `1080×1920`, avatar `320×320`, slides 16:9 `1280×720`, Open Graph `1200×630`. Em vídeo vertical, texto e logo longe do topo e da base (botões e legenda do app cobrem). Confira a especificação atual do canal antes de campanha paga.

## Regra 6: criando uma peça

1. **Briefing**: objetivo, canal, público (qual persona de `project-icp-personas.md`), oferta, CTA. Escolha o formato em `FORMATS`.
2. **Leia antes de propor**: este arquivo, `project-voice-tone.md` (pilares e formatos que funcionam), `project-funil.md` (para onde a peça leva) e `project-competitors.md` (o que já existe, para fazer melhor, nunca copiar).
3. **Proponha 2 ou 3 variações**, cada uma com título, CTA, pilar e a hipótese (por que deve funcionar). Ao variar algo que já deu certo, mude uma coisa por vez.
4. **Construa** com os tokens e o `<Logo />` (React) ou com `tokens.css` + SVGs (HTML/slides). Confira contraste, tamanho mínimo do logo e área segura.
5. **CTA**: no site, todo botão passa por `whatsappUrl(mensagem)` de `apps/landing-page/lib/whatsapp.ts`, com a mensagem dizendo de onde a pessoa veio ("Vim pelo post da 6x1"), para medir qual porta funciona.
6. **Feche o loop**: quando a peça tiver resultado (conversas no WhatsApp, alcance), registre o aprendizado em `.agents/knowledge/` (ou proponha um knowledge novo) para a próxima peça partir dele.

## Checklist rápido

- [ ] Nenhum hex, fonte ou logo copiado: tudo de `@repo/brand` ou do tema Tailwind.
- [ ] Um único destaque em cobre; Cobre Claro sobre o Azul Noite.
- [ ] Logo na versão e no tom certos, acima do tamanho mínimo, sem "DP" ao lado.
- [ ] Manrope; títulos em até 3 linhas; sem caixa alta corrida.
- [ ] Fala com o dono; um assunto; termina com ação; fonte de todo número; sem travessão; ≤ 1 emoji.
