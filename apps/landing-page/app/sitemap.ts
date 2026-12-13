import type { MetadataRoute } from "next";
import { site } from "../lib/site";

// Ao criar páginas novas (artigos, materiais gratuitos, páginas de Petrolina e Juazeiro),
// inclua as rotas aqui. Artigos devem usar a data real de atualização em lastModified.
const routes: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority }) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority,
  }));
}
