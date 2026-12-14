import { useId, type CSSProperties } from "react";

import { LOGO_LAYOUTS, SYMBOL_PATHS } from "../logo-paths.js";
import { BRAND, COLORS, LOGO_MONO_COLORS, LOGO_TONES } from "../tokens.js";

export type LogoLayout = "horizontal" | "vertical" | "symbol" | "avatar";

/**
 * `positive`: light background (Linho, Areia, white).
 * `negative`: on Azul Noite or a dark photo.
 * `mono`: a single color (stamp, embroidery, invoice, on copper).
 */
export type LogoTone = "positive" | "negative" | "mono";

export type LogoMonoColor = keyof typeof LOGO_MONO_COLORS;

export interface LogoProps {
  /** Logo version. `avatar` is the symbol on an Azul Noite circle (profile picture), always negative. */
  layout?: LogoLayout;
  tone?: LogoTone;
  /** Horizontal only: shows the "Gestão de Departamento Pessoal" descriptor. Below 260 px wide, use `false`. */
  descriptor?: boolean;
  /** Only with `tone="mono"`: one of the approved colors. */
  monoColor?: LogoMonoColor;
  /** Copper gradient on the p. Optional, screen only and above 48 px. Ignored on `mono`. */
  shine?: boolean;
  /** Height in px (the width follows the proportion). Pass `height` or `width`. */
  height?: number;
  /** Width in px (the height follows the proportion). */
  width?: number;
  /** Text for screen readers. `null` marks the logo as decorative. */
  title?: string | null;
  className?: string;
  style?: CSSProperties;
}

const AVATAR = { size: 320, scale: 1.8196 } as const;

function geometryFor(layout: LogoLayout, descriptor: boolean) {
  if (layout === "horizontal")
    return LOGO_LAYOUTS[descriptor ? "horizontal" : "horizontal-no-descriptor"];
  if (layout === "vertical") return LOGO_LAYOUTS.vertical;
  if (layout === "symbol") return LOGO_LAYOUTS.symbol;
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
 * Official Eixo d|p logo as inline SVG (no extra request). Every version in
 * the brand manual comes from here; the same drawings exist as files in
 * `@repo/brand/assets/logos/`. There is deliberately no free color prop.
 *
 * @example
 * <Logo tone="negative" height={40} />
 * <Logo layout="symbol" shine width={64} />
 * <Logo tone="mono" monoColor="white" descriptor={false} />
 */
export function Logo({
  layout = "horizontal",
  tone = "positive",
  descriptor = true,
  monoColor = "navy",
  shine = false,
  height,
  width,
  title = BRAND.name,
  className,
  style,
}: LogoProps) {
  const gradientId = `dpcr-copper-${useId().replace(/[^\w-]/g, "")}`;
  // The avatar is always negative: light symbol on the Azul Noite circle.
  const effectiveTone: LogoTone = layout === "avatar" ? "negative" : tone;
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
