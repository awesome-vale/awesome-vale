import type { APIRoute } from "astro";
import { pages, url } from "../site";
import { lastUpdated } from "../updated";

export const GET: APIRoute = async () => {
  const urls = (await pages()).map(
    (page) => `  <url>
    <loc>${url(page)}</loc>
    <lastmod>${lastUpdated(...page.sources).toISOString()}</lastmod>
  </url>`,
  );
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
};
