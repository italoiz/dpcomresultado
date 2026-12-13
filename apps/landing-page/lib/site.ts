// Fonte única dos dados de SEO/GEO e de contato. Copy segue o tom de voz do manual:
// firme, claro, do lado do dono; sem juridiquês e sem "alavancar/transformar".
export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://dpcomresultado.com.br",
  name: "DP com Resultado",
  descriptor: "Gestão de Departamento Pessoal",
  title: "DP com Resultado · Departamento Pessoal em Petrolina e Juazeiro",
  headline: "O DP da sua empresa em dia, sem susto no fim do mês.",
  description:
    "DP com Resultado cuida do Departamento Pessoal de pequenas e médias empresas em Petrolina - PE e Juazeiro - BA: folha de pagamento, admissões, rescisões e eSocial para empresas de 5 a 50 funcionários.",
  services: [
    "Folha de pagamento",
    "Admissões",
    "Rescisões",
    "eSocial",
    "Diagnóstico da nova jornada de trabalho",
  ],
  locale: "pt_BR",
  city: "Petrolina",
  region: "PE",
  areaServed: ["Petrolina - PE", "Juazeiro - BA", "Vale do São Francisco"],
  // PLACEHOLDER: número do WhatsApp da empresa só com dígitos, com DDI e DDD (ex.: "5587999999999").
  // Enquanto for null, o botão de WhatsApp não aparece.
  whatsapp: null as string | null,
  // PLACEHOLDER: e-mail de contato
  email: null as string | null,
  // Perfis oficiais (Instagram, TikTok, Perfil da Empresa no Google). Preencher quando existirem.
  sameAs: [] as string[],
} as const;
