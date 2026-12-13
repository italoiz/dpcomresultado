/**
 * Tokens da marca DP com Resultado: a fonte única de cores, degradê, fonte,
 * regras do logo e formatos. Tudo que leva a marca (site, dashboards,
 * apresentações, criativos) importa daqui em vez de copiar um hex.
 *
 * `tokens.test.ts` falha se o tema Tailwind
 * (`packages/tailwind-config/shared-styles.css`) se desencontrar de `COLORS`.
 * Mudou uma cor? Mude os dois no mesmo PR.
 */

export const BRAND = {
  /** Nome por extenso em todo campo de texto (perfil, e-mail, proposta). */
  name: "DP com Resultado",
  /** Como o logo é lido: o símbolo d|p substitui a sigla "DP". */
  logoReads: "dp com Resultado",
  descriptor: "Gestão de Departamento Pessoal",
  /** Frase de assinatura do conceito Eixo d|p. */
  signature: "Empresa e pessoas, dois lados do mesmo eixo.",
  /** Frase principal do site (deck do funil). */
  headline: "O DP da sua empresa em dia, sem susto no fim do mês.",
  instagram: "@dpcomresultado",
  site: "https://dpcomresultado.com.br",
  region: "Petrolina (PE) e Juazeiro (BA)",
} as const;

/**
 * Paleta "Noite e cobre". As chaves são os nomes dos tokens do Tailwind
 * (`bg-noite`, `text-cobre-claro`...).
 */
export const COLORS = {
  noite: "#0A1628",
  "card-escuro": "#14233A",
  cobre: "#A86A3D",
  "cobre-claro": "#D29A6C",
  "cobre-texto": "#8A5530",
  ardosia: "#4A4F5A",
  "ardosia-clara": "#C2C8D2",
  areia: "#EDE4D8",
  linho: "#F6F1EA",
} as const;

export type ColorToken = keyof typeof COLORS;

/** Nome de cada cor no manual e para que ela serve. */
export const COLOR_ROLES: Record<ColorToken, { name: string; use: string }> = {
  noite: { name: "Azul Noite", use: "Base: fundos escuros, logo, títulos" },
  "card-escuro": {
    name: "Card escuro",
    use: "Cards e superfícies sobre o Azul Noite",
  },
  cobre: { name: "Cobre", use: "O p do símbolo e um destaque por peça" },
  "cobre-claro": { name: "Cobre Claro", use: "O cobre sobre o Azul Noite" },
  "cobre-texto": {
    name: "Cobre Texto",
    use: "Texto cobre pequeno em fundo claro",
  },
  ardosia: {
    name: "Ardósia",
    use: "Texto de apoio e descritor em fundo claro",
  },
  "ardosia-clara": {
    name: "Ardósia Clara",
    use: "Texto de apoio e descritor sobre o Azul Noite",
  },
  areia: { name: "Areia", use: "Fundos alternados e cards claros" },
  linho: { name: "Linho", use: "Fundo padrão" },
};

/** Proporção das cores numa peça típica (manual, página da paleta). */
export const COLOR_PROPORTION = {
  noite: 0.5,
  linho: 0.3,
  areia: 0.1,
  cobre: 0.06,
} as const;

/** Referência de impressão (CMYK estimado para couché: confirmar com prova). */
export const PRINT_COLORS = {
  noite: { cmyk: [90, 75, 45, 65], rgb: [10, 22, 40] },
  cobre: { cmyk: [20, 60, 85, 15], rgb: [168, 106, 61] },
  "cobre-claro": { cmyk: [10, 40, 60, 0], rgb: [210, 154, 108] },
  "cobre-texto": { cmyk: [25, 65, 90, 25], rgb: [138, 85, 48] },
  ardosia: { cmyk: [65, 55, 40, 30], rgb: [74, 79, 90] },
  areia: { cmyk: [6, 9, 15, 0], rgb: [237, 228, 216] },
  linho: { cmyk: [2, 4, 7, 0], rgb: [246, 241, 234] },
} as const;

export interface GradientStop {
  color: string;
  offset: number;
}

/**
 * Degradê cobre ("brilho"). Opcional: só no p do símbolo, só em tela e acima
 * de 48 px, um por peça. `claro` vai em fundo claro; `escuro`, sobre o Azul
 * Noite. No impresso, o brilho é hot stamping cobre.
 */
export const COPPER_GRADIENT = {
  claro: [
    { color: "#7E4A27", offset: 0 },
    { color: "#B97C4B", offset: 0.45 },
    { color: "#E0AE80", offset: 0.55 },
    { color: "#9A5F35", offset: 1 },
  ],
  escuro: [
    { color: "#A86A3D", offset: 0 },
    { color: "#E2AC7C", offset: 0.45 },
    { color: "#F6D2AC", offset: 0.55 },
    { color: "#C38552", offset: 1 },
  ],
} as const satisfies Record<string, readonly GradientStop[]>;

export const FONT = {
  family: "Manrope",
  /** Na falta da Manrope (e-mail, Office sem a fonte). */
  fallback: "Arial, sans-serif",
  stack: "Manrope, Arial, sans-serif",
  weights: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
  },
  /** Arquivo variável (100 a 800) neste pacote, licença OFL ao lado. */
  file: "assets/fonts/Manrope-wght.ttf",
} as const;

/**
 * Escala para artes de Instagram de 1080 px de largura. Números sempre em
 * ExtraBold, título em até 3 linhas, nada de frase inteira em caixa alta.
 */
export const TYPE_SCALE_SOCIAL = {
  title: { size: [88, 104], weight: 800 },
  subtitle: { size: [44, 52], weight: 700 },
  body: { size: [36, 40], weight: 500 },
  label: { size: [28, 32], weight: 600 },
} as const;

/** Cores de cada tom do logo: d, p, nome e descritor. */
export const LOGO_TONES = {
  positivo: {
    d: COLORS.noite,
    p: COLORS.cobre,
    wordmark: COLORS.noite,
    descriptor: COLORS.ardosia,
    gradient: COPPER_GRADIENT.claro,
  },
  negativo: {
    d: "#FFFFFF",
    p: COLORS["cobre-claro"],
    wordmark: "#FFFFFF",
    descriptor: COLORS["ardosia-clara"],
    gradient: COPPER_GRADIENT.escuro,
  },
} as const;

/** Cores aprovadas para o logo em uma cor só. */
export const LOGO_MONO_COLORS = {
  noite: COLORS.noite,
  branco: "#FFFFFF",
  preto: "#000000",
} as const;

/**
 * Tamanho mínimo de cada versão do logo (largura). Abaixo disso, troque de
 * versão: horizontal → sem descritor → símbolo.
 */
export const LOGO_MIN_WIDTH = {
  horizontal: { px: 260, mm: 55 },
  "horizontal-sem-descritor": { px: 140, mm: 30 },
  vertical: { px: 160, mm: 35 },
  simbolo: { px: 16, mm: 6 },
  /** O brilho não vai para o impresso. */
  "simbolo-brilho": { px: 48, mm: null },
} as const;

/**
 * Área de proteção: meio bojo (½ X) em volta do logo, sem texto, borda ou
 * imagem. X = 48 unidades do símbolo, então a margem é 24 unidades
 * (os SVGs de `assets/logos` já trazem essa margem).
 */
export const LOGO_CLEAR_SPACE_UNITS = 24;

/** Geometria do símbolo (unidades do viewBox -51 -44 102 88). */
export const SYMBOL_GEOMETRY = {
  /** Diâmetro do bojo, igual à altura-x da Manrope. */
  x: 48,
  /** Espessura da haste, ¼ de X. */
  t: 12,
  /** Ascendente do d e descendente do p. */
  a: 20,
  /** Vão do eixo entre as hastes: nunca fechar nem abrir. */
  g: 6,
} as const;

/** Formatos das peças, em px. */
export const FORMATS = {
  instagramFeed: { width: 1080, height: 1350 },
  instagramSquare: { width: 1080, height: 1080 },
  /** Stories, Reels e TikTok. */
  vertical: { width: 1080, height: 1920 },
  instagramAvatar: { width: 320, height: 320 },
  slides: { width: 1280, height: 720 },
  openGraph: { width: 1200, height: 630 },
} as const;
