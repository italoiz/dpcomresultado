// Região do projeto no PostHog: "us" (padrão) ou "eu". Define para onde o proxy /ingest encaminha
export const posthogRegion =
  process.env.NEXT_PUBLIC_POSTHOG_REGION === "eu" ? "eu" : "us";

export const posthogHosts = {
  ingest: `https://${posthogRegion}.i.posthog.com`,
  assets: `https://${posthogRegion}-assets.i.posthog.com`,
  ui: `https://${posthogRegion}.posthog.com`,
};
