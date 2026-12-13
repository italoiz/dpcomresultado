import posthog from "posthog-js";
import { posthogHosts } from "./lib/posthog";

const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;

// Sem chave (dev local, preview) o PostHog não sobe
if (key) {
  posthog.init(key, {
    // Proxy em next.config.ts: evita bloqueadores e mantém tudo no domínio do site
    api_host: "/ingest",
    ui_host: posthogHosts.ui,
    defaults: "2026-08-30",
    // Sem cookies nem localStorage (LGPD): não exige banner de consentimento.
    // Contrapartida: cada visita conta como visitante novo.
    persistence: "memory",
    person_profiles: "identified_only",
    // Gravação de sessão desligada até existir política de privacidade publicada
    disable_session_recording: true,
    respect_dnt: true,
  });
}
