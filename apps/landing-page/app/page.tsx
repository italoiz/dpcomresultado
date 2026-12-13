import Image from "next/image";
import logo from "../public/brand/eixo-vertical-negativo-brilho.svg";
import { site } from "../lib/site";
import { structuredData } from "../lib/structured-data";
import { whatsappUrl } from "../lib/whatsapp";

export default function Page() {
  const whatsapp = whatsappUrl();

  return (
    <main className="relative flex min-h-dvh flex-col items-center overflow-hidden px-5 pt-16 pb-6 text-center">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData()).replace(/</g, "\\u003c"),
        }}
      />
      {/* Brilho cobre bem suave atrás do logo, para o Azul Noite não ficar chapado */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/3 left-1/2 size-[min(140vw,64rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,var(--color-cobre)_0%,transparent_62%)] opacity-20"
      />

      <div className="relative flex flex-1 flex-col items-center justify-center">
        {/* Versão negativa sobre o Azul Noite; o degradê cobre no p só em tela e grande, como pede o manual */}
        <Image
          src={logo}
          alt={`${site.name} · ${site.descriptor}`}
          preload
          className="h-auto w-[min(78vw,380px)] motion-safe:animate-fade-up"
        />

        <div className="mt-14 flex flex-col items-center motion-safe:animate-fade-up motion-safe:[animation-delay:250ms]">
          <p className="text-xs font-semibold tracking-[0.35em] text-cobre-claro uppercase">
            Site em construção
          </p>
          <span aria-hidden className="mt-5 h-px w-10 bg-cobre" />
          <h1 className="mt-6 max-w-2xl text-3xl font-extrabold tracking-tight text-balance text-white sm:text-5xl">
            {site.headline}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-pretty text-ardosia-clara sm:text-lg">
            Folha de pagamento, admissões, rescisões e eSocial para empresas de
            5 a 50 funcionários em Petrolina e Juazeiro.
          </p>

          {whatsapp ? (
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-cobre-claro px-7 py-3.5 text-sm font-bold text-noite transition-colors hover:bg-areia focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobre-claro"
            >
              Falar no WhatsApp
            </a>
          ) : (
            <p className="mt-10 text-sm font-medium text-areia/70">
              Em breve, tudo sobre o DP da sua empresa por aqui.
            </p>
          )}
        </div>
      </div>

      <footer className="relative mt-16 text-xs tracking-wide text-ardosia-clara/60">
        © {new Date().getFullYear()} {site.name} · {site.descriptor}
      </footer>
    </main>
  );
}
