# Manual da Marca · DP com Resultado

Resumo do "Manual de Marca - DP com Resultado (v1)", aprovado em dezembro de 2026. **A marca em código fica em `packages/brand` (`@repo/brand`)**: tokens, os 30 SVGs do logo, o componente `<Logo />` e a fonte. Importe de lá; nunca copie hex, fonte ou desenho do logo para outro lugar. As regras checáveis para agentes estão na skill `brand-guidelines`.

Posicionamento e arquétipos: `project-positioning.md`. Tom de voz e conteúdo: `project-voice-tone.md`.

## 1. O conceito: Eixo d|p

- O símbolo nasce das letras da sigla: o **d** girado 180° é o **p** (d de departamento, p de pessoal). O d fica na cor do texto; o p em cobre.
- Leitura: **"Empresa e pessoas, dois lados do mesmo eixo."** Quando a parte de pessoal está em ordem, os dois lados ficam em equilíbrio.
- O símbolo substitui as letras "DP": o logo se lê **"dp com Resultado"**, numa palavra só. Nunca escreva "DP" ao lado do símbolo.
- Por que esse conceito: é exclusivo (só existe porque o nome tem d e p), a simetria comunica ordem e controle (arquétipo Governante), não usa metáfora literal (nada de visto, calendário, balança ou aperto de mão, que são clichês do setor), funciona pequeno e senta na linha do texto.
- Descartados antes: 3 direções (visto, grade, selo) e 4 variações do visto, por usarem símbolos literais.
- Ponto de atenção: o símbolo sozinho mostra "dp" mas não diz o ramo. Mitigação: descritor fixo nas versões completas, nome por extenso em todo campo de texto, símbolo sozinho só onde o nome já aparece ao lado, teste de 5 segundos com 5 donos de empresa (meta: 4 acertos).

## 2. Construção do símbolo

Medidas tiradas da própria fonte Manrope (unidades do viewBox `-51 -44 102 88`):

| Medida          | Valor | Regra                                          |
| --------------- | ----- | ---------------------------------------------- |
| X (bojo)        | 48    | Diâmetro do bojo = altura-x da Manrope         |
| T (haste)       | 12    | ¼ de X, igual à haste da Manrope ExtraBold     |
| A (ascendente)  | 20    | O d sobe e o p desce a mesma medida            |
| G (vão do eixo) | 6     | Espaço entre as hastes. Nunca fechar nem abrir |

Os caminhos ficam em `packages/brand/src/logo-paths.ts` (gerado dos SVGs, travado por teste).

## 3. Versões do logo

- **Horizontal com descritor** "Gestão de Departamento Pessoal": versão principal.
- **Horizontal sem descritor**: abaixo de 260 px de largura e em rodapés de post.
- **Vertical**: espaços quadrados.
- **Símbolo**: foto de perfil, favicon, marca d'água.
- **Avatar do Instagram**: símbolo em negativo num círculo Azul Noite, ocupando cerca de 60% do círculo.

Tons: **positivo** (fundo Linho ou branco), **negativo** (sobre Azul Noite), **mono noite** (carimbo, bordado, brinde), **mono branco** (sobre cobre ou foto escura), **mono preto** (nota fiscal, impressão sem cor). No código: `<Logo layout tone descriptor monoColor shine />`, com valores em inglês (`tone="positive" | "negative" | "mono"`, `monoColor="navy" | "white" | "black"`, `layout="symbol"` para o símbolo; ver `code-language.md`).

### Tamanho mínimo e área de proteção

| Versão                   | Digital | Impresso     |
| ------------------------ | ------- | ------------ |
| Horizontal com descritor | 260 px  | 55 mm        |
| Horizontal sem descritor | 140 px  | 30 mm        |
| Vertical                 | 160 px  | 35 mm        |
| Símbolo                  | 16 px   | 6 mm         |
| Símbolo com brilho       | 48 px   | não imprimir |

Área de proteção: meio bojo (½ X) em volta, sem texto, borda ou imagem. Os SVGs já trazem essa margem.

### Usos incorretos

Distorcer; girar o símbolo; trocar as cores do d e do p; usar cores fora da paleta; repetir "DP" ao lado do símbolo; abrir ou fechar o vão do eixo; fundo sem contraste; sombra, contorno ou brilho dourado.

### Fosco ou com brilho

- O cobre **fosco** é o padrão. O **brilho** (degradê cobre) é para momentos especiais: foto de perfil, capas de destaque, post de lançamento, capa de proposta.
- Regras: só no p (nunca no d nem nas letras), só em tela e acima de 48 px, um degradê por peça. No impresso, o brilho de verdade é hot stamping cobre.
- Por quê: o dourado metálico usado em tudo era um dos problemas do logo antigo. Usado pouco, vira assinatura.

## 4. Paleta "Noite e cobre"

| Token (Tailwind / `COLORS`) | Nome          | HEX       | Uso                                 |
| --------------------------- | ------------- | --------- | ----------------------------------- |
| `noite`                     | Azul Noite    | `#0A1628` | Base: fundos escuros, logo, títulos |
| `card-escuro`               | Card escuro   | `#14233A` | Cards sobre o Azul Noite            |
| `cobre`                     | Cobre         | `#A86A3D` | O p e um destaque por peça          |
| `cobre-claro`               | Cobre Claro   | `#D29A6C` | O cobre sobre o Azul Noite          |
| `cobre-texto`               | Cobre Texto   | `#8A5530` | Texto cobre pequeno em fundo claro  |
| `ardosia`                   | Ardósia       | `#4A4F5A` | Texto de apoio, descritor           |
| `ardosia-clara`             | Ardósia Clara | `#C2C8D2` | Texto de apoio sobre o Azul Noite   |
| `areia`                     | Areia         | `#EDE4D8` | Fundos alternados e cards           |
| `linho`                     | Linho         | `#F6F1EA` | Fundo padrão                        |

Regras de cor:

- Fundo padrão Linho; Azul Noite para capas e peças escuras. Proporção típica: Noite 50%, Linho 30%, Areia 10%, Cobre 6%.
- Cobre só em **um** destaque por peça e no p do símbolo.
- Sobre o Azul Noite, o cobre é sempre o Cobre Claro (7,4:1).
- Cobre sobre Linho dá só 3,9:1: use em títulos grandes e no símbolo; para texto pequeno, Cobre Texto (5,5:1). Azul Noite sobre Linho: 16:1. `contrastRatio` em `@repo/brand/contrast` confere qualquer par.
- Degradê cobre (opcional): claro `#7E4A27 → #B97C4B → #E0AE80 → #9A5F35`; escuro `#A86A3D → #E2AC7C → #F6D2AC → #C38552` (`COPPER_GRADIENT.light` / `.dark`).
- CMYK em `PRINT_COLORS` é estimado para papel couché: confirmar com prova impressa antes da primeira tiragem.

Por que essas cores: **azul** é a cor que mais transmite confiança em serviços de dinheiro e lei (e o logo antigo já era azul); escurecido quase até o preto, ganha autoridade e se afasta do azul-royal comum em contabilidades. **Cobre** é o lado humano (o p de pessoas), quente e raro no setor, lembra o dourado que ela usava, mas fosco. **Linho e Areia** no lugar do branco puro lembram papel de qualidade e deixam o feed mais calmo.

## 5. Tipografia

- **Manrope**, uma família para tudo (geométrica, gratuita, números muito claros). É a mesma fonte do logo. Na falta dela, Arial.
- Arquivo variável em `packages/brand/assets/fonts/Manrope-wght.ttf` (OFL). Na landing page: woff2 auto-hospedado via `next/font/local` (não usar Google Fonts).
- Escala para arte de Instagram (1080 px): título 800 / 88 a 104 px; subtítulo 700 / 44 a 52 px; texto de apoio 500 / 36 a 40 px; rótulo, @ e fonte 600 / 28 a 32 px (`TYPE_SCALE_SOCIAL`).
- Título em até 3 linhas, texto alinhado à esquerda, números sempre em ExtraBold, nada de frase inteira em caixa alta.

## 6. Aplicações

- **Instagram**: nome do perfil "DP com Resultado" (limite de 30 caracteres, por isso o descritor abre a bio); foto = avatar com brilho; destaques com capas iguais em Azul Noite e ponto cobre; link direto para o WhatsApp com mensagem pronta. Feed 4:5 (1080 × 1350) alternando Noite, Linho e Areia como uma grade; cobre como fundo uma vez a cada nove posts (pilar Bastidores). Fonte da regra sempre no rodapé.
- **Reels e TikTok**: 1080 × 1920, ela falando para a câmera, legenda sempre ligada, texto curto em Manrope ExtraBold dentro da área segura.
- **Papelaria**: cartão 90 × 50 mm, couché fosco 300 g, frente com logo horizontal e p em hot stamping cobre, verso Azul Noite com contatos e o símbolo sangrando no canto. Assinatura de e-mail com nome, descritor, telefone, @ e site.
- **Slides**: 16:9 (1280 × 720), PDF via Chromium headless.

Formatos em `FORMATS` (`@repo/brand/tokens`).

## Arquivos de origem

A versão navegável deste manual é o brand book `packages/brand/dist/brand-book.html`, gerado no build a partir dos tokens (fonte em `packages/brand/src/book/`): abra no navegador para ver logos, cores e tipografia renderizados.

Os PDFs do manual (versão completa e versão v1 em linguagem simples) e o gerador dos SVGs ficam fora do repo. Coloque cópias locais em `.scratchpad/branding/` (no `.gitignore`) se precisar consultar.
