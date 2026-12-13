import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Símbolo Eixo d|p sobre Azul Noite; o p em Cobre Claro, como pede o manual sobre fundo escuro
export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#0a1628",
      }}
    >
      <svg viewBox="-60 -60 120 120" width={150} height={150}>
        <path
          d="M-15 -44H-3V24H-15V20.785A24 24 0 1 1 -15 -20.785ZM-39 0A12 12 0 1 0 -15 0A12 12 0 1 0 -39 0Z"
          fill="#FFFFFF"
          fillRule="evenodd"
        />
        <path
          d="M15 44H3V-24H15V-20.785A24 24 0 1 1 15 20.785ZM39 0A12 12 0 1 0 15 0A12 12 0 1 0 39 0Z"
          fill="#D29A6C"
          fillRule="evenodd"
        />
      </svg>
    </div>,
    size,
  );
}
