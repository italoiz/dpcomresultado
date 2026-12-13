import { site } from "./site";

// JSON-LD (schema.org) para buscadores e LLMs entenderem o que a empresa faz, para quem e onde.
export function structuredData() {
  const orgId = `${site.url}/#organizacao`;
  const sameAs = site.sameAs.length > 0 ? { sameAs: site.sameAs } : {};
  const contato = site.whatsapp ? { telephone: `+${site.whatsapp}` } : {};
  const email = site.email ? { email: site.email } : {};
  const address = {
    "@type": "PostalAddress",
    addressLocality: site.city,
    addressRegion: site.region,
    addressCountry: "BR",
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        description: site.description,
        inLanguage: "pt-BR",
        publisher: { "@id": orgId },
      },
      {
        "@type": "ProfessionalService",
        "@id": orgId,
        name: site.name,
        slogan: site.descriptor,
        description: site.description,
        url: site.url,
        logo: `${site.url}/icon.svg`,
        image: `${site.url}/opengraph-image`,
        address,
        areaServed: site.areaServed,
        knowsAbout: [
          "Departamento Pessoal",
          "Folha de pagamento",
          "eSocial",
          "Admissão e rescisão de funcionários",
          "Jornada de trabalho",
          "Contrato de safra",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Serviços de Departamento Pessoal",
          itemListElement: site.services.map((name) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name },
          })),
        },
        ...contato,
        ...email,
        ...sameAs,
      },
    ],
  };
}
