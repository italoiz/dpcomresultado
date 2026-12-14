/**
 * DP com Resultado brand tokens: the single source for colors, gradient,
 * font, logo rules and formats. Everything that carries the brand (site,
 * dashboards, decks, creatives) imports from here instead of copying a hex.
 *
 * `tokens.test.ts` fails if the Tailwind theme
 * (`packages/tailwind-config/shared-styles.css`) drifts from `COLORS`.
 * Changed a color? Change both in the same PR.
 *
 * Color keys are the palette's proper names from the brand manual (they are
 * also the Tailwind class names, e.g. `bg-noite`), so they stay in Portuguese.
 * Everything else in this package is en_US.
 */

export const BRAND = {
  /** Full name, used in every text field (profile, e-mail, proposal). */
  name: "DP com Resultado",
  /** How the logo reads: the d|p symbol replaces the letters "DP". */
  logoReads: "dp com Resultado",
  descriptor: "Gestão de Departamento Pessoal",
  /** Signature line of the Eixo d|p concept. */
  signature: "Empresa e pessoas, dois lados do mesmo eixo.",
  /** Main headline of the site (from the funnel deck). */
  headline: "O DP da sua empresa em dia, sem susto no fim do mês.",
  instagram: "@dpcomresultado",
  site: "https://dpcomresultado.com.br",
  region: "Petrolina (PE) e Juazeiro (BA)",
} as const;

/** "Noite e cobre" palette, keyed by the Tailwind token names. */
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

/** Name of each color in the brand manual and what it is for. */
export const COLOR_ROLES: Record<ColorToken, { name: string; use: string }> = {
  noite: { name: "Azul Noite", use: "Base: dark backgrounds, logo, headings" },
  "card-escuro": {
    name: "Card escuro",
    use: "Cards and surfaces on Azul Noite",
  },
  cobre: {
    name: "Cobre",
    use: "The p of the symbol and one highlight per piece",
  },
  "cobre-claro": { name: "Cobre Claro", use: "Copper on Azul Noite" },
  "cobre-texto": {
    name: "Cobre Texto",
    use: "Small copper text on light backgrounds",
  },
  ardosia: {
    name: "Ardósia",
    use: "Supporting text and descriptor on light backgrounds",
  },
  "ardosia-clara": {
    name: "Ardósia Clara",
    use: "Supporting text and descriptor on Azul Noite",
  },
  areia: { name: "Areia", use: "Alternate backgrounds and light cards" },
  linho: { name: "Linho", use: "Default background" },
};

/** Share of each color in a typical piece (brand manual, palette page). */
export const COLOR_PROPORTION = {
  noite: 0.5,
  linho: 0.3,
  areia: 0.1,
  cobre: 0.06,
} as const;

/** Print reference (CMYK estimated for coated paper: confirm with a proof). */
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
 * Copper gradient ("shine"). Optional: only on the p of the symbol, only on
 * screen and above 48 px, one per piece. `light` goes on light backgrounds;
 * `dark`, on Azul Noite. In print, the shine is copper hot stamping.
 */
export const COPPER_GRADIENT = {
  light: [
    { color: "#7E4A27", offset: 0 },
    { color: "#B97C4B", offset: 0.45 },
    { color: "#E0AE80", offset: 0.55 },
    { color: "#9A5F35", offset: 1 },
  ],
  dark: [
    { color: "#A86A3D", offset: 0 },
    { color: "#E2AC7C", offset: 0.45 },
    { color: "#F6D2AC", offset: 0.55 },
    { color: "#C38552", offset: 1 },
  ],
} as const satisfies Record<string, readonly GradientStop[]>;

export const FONT = {
  family: "Manrope",
  /** When Manrope is not available (e-mail, Office without the font). */
  fallback: "Arial, sans-serif",
  stack: "Manrope, Arial, sans-serif",
  weights: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
  },
  /** Variable file (100 to 800) in this package, OFL license next to it. */
  file: "assets/fonts/Manrope-wght.ttf",
} as const;

/**
 * Type scale for 1080 px wide Instagram artwork. Numbers always in
 * ExtraBold, headings up to 3 lines, never a whole sentence in caps.
 */
export const TYPE_SCALE_SOCIAL = {
  title: { size: [88, 104], weight: 800 },
  subtitle: { size: [44, 52], weight: 700 },
  body: { size: [36, 40], weight: 500 },
  label: { size: [28, 32], weight: 600 },
} as const;

/** Colors of each logo tone: d, p, wordmark and descriptor. */
export const LOGO_TONES = {
  positive: {
    d: COLORS.noite,
    p: COLORS.cobre,
    wordmark: COLORS.noite,
    descriptor: COLORS.ardosia,
    gradient: COPPER_GRADIENT.light,
  },
  negative: {
    d: "#FFFFFF",
    p: COLORS["cobre-claro"],
    wordmark: "#FFFFFF",
    descriptor: COLORS["ardosia-clara"],
    gradient: COPPER_GRADIENT.dark,
  },
} as const;

/** Approved colors for the single-color logo. */
export const LOGO_MONO_COLORS = {
  navy: COLORS.noite,
  white: "#FFFFFF",
  black: "#000000",
} as const;

/**
 * Minimum width of each logo version. Below it, switch versions:
 * horizontal → horizontal without descriptor → symbol.
 */
export const LOGO_MIN_WIDTH = {
  horizontal: { px: 260, mm: 55 },
  "horizontal-no-descriptor": { px: 140, mm: 30 },
  vertical: { px: 160, mm: 35 },
  symbol: { px: 16, mm: 6 },
  /** The shine is never printed. */
  "symbol-shine": { px: 48, mm: null },
} as const;

/**
 * Clear space: half a bowl (½ X) around the logo, with no text, border or
 * image. X = 48 symbol units, so the margin is 24 units (the SVGs in
 * `assets/logos` already include it).
 */
export const LOGO_CLEAR_SPACE_UNITS = 24;

/** Symbol geometry (units of the -51 -44 102 88 viewBox). */
export const SYMBOL_GEOMETRY = {
  /** Bowl diameter, equal to Manrope's x-height. */
  x: 48,
  /** Stem thickness, ¼ of X. */
  t: 12,
  /** Ascender of the d and descender of the p. */
  a: 20,
  /** Axis gap between the stems: never close or widen it. */
  g: 6,
} as const;

/** Piece formats, in px. */
export const FORMATS = {
  instagramFeed: { width: 1080, height: 1350 },
  instagramSquare: { width: 1080, height: 1080 },
  /** Stories, Reels and TikTok. */
  vertical: { width: 1080, height: 1920 },
  instagramAvatar: { width: 320, height: 320 },
  slides: { width: 1280, height: 720 },
  openGraph: { width: 1200, height: 630 },
} as const;
