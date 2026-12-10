import cities from "@/data/cities.json";
import { services } from "@/components/common/data";
import { sectors } from "@/components/Sectors/sectors-data";
import { contentEntries, siteOrigin, sitemapResponse, sourceDates } from "@/lib/sitemaps/xml";

export function GET(request: Request) {
  const dates = sourceDates();
  const origin = siteOrigin();
  return sitemapResponse([
    ...dates.pages.map(({ path, lastModified }) => ({ url: origin + path, lastModified })),
    ...cities.map(({ slug }) => ({ url: `${origin}/${slug}` })),
    ...contentEntries("services", services, dates.services),
    ...contentEntries("sectors", sectors),
  ], "main", request);
}
