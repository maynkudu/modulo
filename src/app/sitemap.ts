import type { MetadataRoute } from "next";
import { allCatalogItems, getCatalogPath, getPreviewPath } from "@/lib/catalog";
import { sitePages } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { skillCatalogEntries } from "@/lib/skill-catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...skillCatalogEntries.map(entry => ({ url: absoluteUrl(entry.href), images: [absoluteUrl(entry.thumbnail.src)] })),
    ...Object.values(sitePages).filter(({ path }) => !["/work", "/services", "/contact", "/studio", "/registry"].includes(path)).map(({ path }) => ({
      url: absoluteUrl(path),
      images: [absoluteUrl("/brand/modulo-og.jpg")],
    })),
    ...allCatalogItems.flatMap(({ component, media }) => [getCatalogPath(component.name), getPreviewPath(component.name)].map(path => ({
      url: absoluteUrl(path),
      images: [absoluteUrl(media.thumbnail.src)],
    }))),
  ];
}
