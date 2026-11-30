import { data } from "@/data";
import { discoverSite } from "@/lib/siteDiscovery";

// Prerendered at build time so it is served from the CDN like robots.txt,
// never from a (possibly cold) server function.
export const dynamic = "force-static";
export const revalidate = false;

export const GET = () => {
  const { llmsTxt } = discoverSite(data, data.siteOrigin);
  return new Response(llmsTxt, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
};
