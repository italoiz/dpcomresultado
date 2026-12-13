import type { NextConfig } from "next";
import { posthogHosts } from "./lib/posthog";

// Domínio canônico: dpcomresultado.com.br. As demais variações redirecionam para ele (301).
// Inclua aqui outros domínios que forem registrados (ex.: .com).
const aliasHosts = ["www.dpcomresultado.com.br"];

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  // Exigido pelo proxy do PostHog (endpoints da API terminam com barra)
  skipTrailingSlashRedirect: true,
  async rewrites() {
    return [
      {
        source: "/ingest/static/:path*",
        destination: `${posthogHosts.assets}/static/:path*`,
      },
      {
        source: "/ingest/:path*",
        destination: `${posthogHosts.ingest}/:path*`,
      },
    ];
  },
  async redirects() {
    return aliasHosts.map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host }],
      destination: "https://dpcomresultado.com.br/:path*",
      permanent: true,
    }));
  },
};

export default nextConfig;
