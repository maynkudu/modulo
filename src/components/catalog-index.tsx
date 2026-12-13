import { RuneIcon } from "runeicons-react";
import { allCatalogItems, getCatalogPath } from "@/lib/catalog";
import { skillCatalogEntries } from "@/lib/skill-catalog";
import { CatalogIndexClient, type CatalogCollection, type CatalogIndexEntry } from "./catalog-index-client";

export type { CatalogCollection } from "./catalog-index-client";

/** Passes only public presentation metadata to the interactive index. */
export function CatalogIndex({ collection = "everything" }: { collection?: CatalogCollection }) {
  const moduleEntries = allCatalogItems.map((item) => {
    const href = getCatalogPath(item.component.name);
    const category = href.startsWith("/pages/") ? "pages" : href.startsWith("/shaders/") ? "shaders" : href.startsWith("/renders/") ? "renders" : href.startsWith("/motion/") ? "motion" : href.startsWith("/fonts/") ? "fonts" : "components";
    return {
      name: item.component.name,
      title: item.component.title ?? item.component.name,
      description: item.component.description,
      keywords: item.keywords,
      addedAt: item.addedAt,
      category,
      group: "group" in item ? item.group : undefined,
      href,
      thumbnail: { src: item.media.thumbnail.src, width: item.media.thumbnail.width, height: item.media.thumbnail.height },
      video: { src: item.media.video.src, width: item.media.video.width, height: item.media.video.height },
    } satisfies CatalogIndexEntry;
  });
  const entries = [...moduleEntries, ...skillCatalogEntries].toSorted((a, b) => b.addedAt.localeCompare(a.addedAt));

  return <CatalogIndexClient collection={collection} entries={entries} searchIcon={<RuneIcon name="tools-search" type="normal" size={18} />} />;
}
