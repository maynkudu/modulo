import type { RegistryItem } from "shadcn/schema";

const sharedFiles = ["page.tsx", "fonts.css", "art/photos.json", "art/photo/route.ts", "licenses/Geist.txt", "README.md"];

function storeFiles(slug: string, files: string[]): NonNullable<RegistryItem["files"]> {
  return [...sharedFiles, ...files].map(file => {
    // Sync uses plain directory names. The installed App Router handler needs a dynamic segment.
    const target = file === "art/photo/route.ts" ? "art/[name]/route.ts" : file;
    return {
      path: "src/registry/" + slug + "/" + file,
      target: "app/" + slug + "/" + target,
      type: file === "page.tsx" ? "registry:page" : file.endsWith(".tsx") ? "registry:component" : "registry:file",
    };
  });
}

export const xernia = {
  name: "xernia" as const,
  type: "registry:page",
  title: "XERNIA",
  description: "Shop wedding clothes and everyday pieces, save a look and try it through checkout.",
  dependencies: ["gsap@^3.15.1", "lenis@^1.3.27", "runeicons-react@^0.1.1"],
  registryDependencies: [],
  files: storeFiles("xernia", [
    "Xernia.tsx", "Wedding.tsx", "Editorial.tsx", "Collection.tsx", "Bag.tsx", "core.tsx", "garments.ts",
    "layout.css", "wedding.css", "shop.css", "order.css", "responsive.css", "licenses/InstrumentSerif.txt",
  ]),
} satisfies RegistryItem;

export const episode = {
  name: "episode" as const,
  type: "registry:page",
  title: "Episode",
  description: "Shop five collections from a fan of campaign photos or put together a custom piece.",
  dependencies: ["gsap@^3.15.1", "lenis@^1.3.27"],
  registryDependencies: [],
  files: storeFiles("episode", [
    "Episode.tsx", "lookbook.ts", "gallery.js", "store.js", "store.d.ts", "episode.css",
    "licenses/NothingYouCouldDo.txt", "licenses/Rune.txt",
  ]),
} satisfies RegistryItem;
