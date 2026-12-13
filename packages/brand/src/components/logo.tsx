import { useId, type CSSProperties } from "react";

import { LOGO_LAYOUTS, SYMBOL_PATHS } from "../logo-paths.js";
import { BRAND, COLORS, LOGO_MONO_COLORS, LOGO_TONES } from "../tokens.js";

export type LogoLayout = "horizontal" | "vertical" | "simbolo" | "avatar";

/**
 * `positivo`: fundo claro (Linho, Areia, branco).
 * `negativo`: sobre o Azul Noite ou foto escura.
 * `mono`: uma cor só (carimbo, bordado, nota fiscal, sobre cobre).
 */
export type LogoTone = "positivo" | "negativo" | "mono";

export type LogoMonoColor = keyof typeof LOGO_MONO_COLORS;

export interface LogoProps {
  /** Versão do logo. `avatar` é o símbolo num círculo Azul Noite (foto de perfil), sempre em negativo. */
  layout?: LogoLayout;
  tone?: LogoTone;
  /** Só no horizontal: mostra o descritor "Gestão de Departamento Pessoal". Abaixo de 260 px de largura, use `false`. */
  descriptor?: boolean;
  /** Só com `tone="mono"`: uma das cores aprovadas. */
  monoColor?: LogoMonoColor;
  /** Degradê cobre no p. Opcional, só em tela e acima de 48 px. Ignorado em `mono`. */
  shine?: boolean;
  /** Altura em px (a largura sai da proporção). Informe `height` ou `width`. */
  height?: number;
  /** Largura em px (a altura sai da proporção). */
  width?: number;
  /** Texto para leitores de tela. `null` marca o logo como decorativo. */
  title?: string | null;
  className?: string;
  style?: CSSProperties;
}

const AVATAR = { size: 320, scale: 1.8196 } as const;

function geometryFor(layout: LogoLayout, descriptor: boolean) {
  if (layout === "horizontal")
    return LOGO_LAYOUTS[descriptor ? "horizontal" : "horizontal-sem-descritor"];
  if (layout === "vertical") return LOGO_LAYOUTS.vertical;
  if (layout === "simbolo") return LOGO_LAYOUTS.simbolo;
  return {
    descriptor: [],
    symbol: { scale: AVATAR.scale, x: AVATAR.size / 2, y: AVATAR.size / 2 },
    viewBox: { height: AVATAR.size, width: AVATAR.size },
    wordmark: [],
  };
}

function colorsFor(tone: LogoTone, monoColor: LogoMonoColor) {
  if (tone === "mono") {
    const color = LOGO_MONO_COLORS[monoColor];
    return {
      d: color,
      descriptor: color,
      gradient: null,
      p: color,
      wordmark: color,
    };
  }
  return LOGO_TONES[tone];
}

/**
 * Logo oficial Eixo d|p como SVG inline (sem requisição extra). Todas as
 * versões do manual saem daqui; os mesmos desenhos existem como arquivo em
 * `@repo/brand/assets/logos/`.
 *
 * @example
 * <Logo tone="negativo" height={40} />
 * <Logo layout="simbolo" shine width={64} />
 * <Logo tone="mono" monoColor="branco" descriptor={false} />
 */
export function Logo({
  layout = "horizontal",
  tone = "positivo",
  descriptor = true,
  monoColor = "noite",
  shine = false,
  height,
  width,
  title = BRAND.name,
  className,
  style,
}: LogoProps) {
  const gradientId = `dpcr-cobre-${useId().replace(/[^\w-]/g, "")}`;
  // O avatar é sempre negativo: símbolo claro sobre o círculo Azul Noite.
  const effectiveTone: LogoTone = layout === "avatar" ? "negativo" : tone;
  const geometry = geometryFor(layout, descriptor);
  const colors = colorsFor(effectiveTone, monoColor);
  const gradient = shine ? colors.gradient : null;

  const ratio = geometry.viewBox.width / geometry.viewBox.height;
  const size =
    width !== undefined
      ? { height: width / ratio, width }
      : { height: height ?? 40, width: (height ?? 40) * ratio };

  const { scale, x, y } = geometry.symbol;
  const a11y =
    title === null
      ? { "aria-hidden": true }
      : { "aria-label": title, role: "img" };

  return (
    <svg
      className={className}
      height={size.height}
      style={{ display: "block", ...style }}
      viewBox={`0 0 ${geometry.viewBox.width} ${geometry.viewBox.height}`}
      width={size.width}
      xmlns="http://www.w3.org/2000/svg"
      {...a11y}
    >
      {gradient && (
        <defs>
          <linearGradient id={gradientId} x1="0" x2="1" y1="0" y2="1">
            {gradient.map((stop) => (
              <stop
                key={stop.offset}
                offset={stop.offset}
                stopColor={stop.color}
              />
            ))}
          </linearGradient>
        </defs>
      )}
      {layout === "avatar" && (
        <circle
          cx={AVATAR.size / 2}
          cy={AVATAR.size / 2}
          fill={COLORS.noite}
          r={AVATAR.size / 2}
        />
      )}
      <g transform={`translate(${x} ${y}) scale(${scale})`}>
        <path d={SYMBOL_PATHS.d} fill={colors.d} fillRule="evenodd" />
        <path
          d={SYMBOL_PATHS.p}
          fill={gradient ? `url(#${gradientId})` : colors.p}
          fillRule="evenodd"
        />
      </g>
      {geometry.wordmark.map((d) => (
        <path d={d} fill={colors.wordmark} key={d.slice(0, 24)} />
      ))}
      {geometry.descriptor.map((d) => (
        <path d={d} fill={colors.descriptor} key={d.slice(0, 24)} />
      ))}
    </svg>
  );
}
