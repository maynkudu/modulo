import type { RegistryItem } from "shadcn/schema";
import type { CatalogItem } from "./catalog";

export const circe = {
  name: "circe" as const,
  type: "registry:component",
  title: "Circe",
  description: "A layered Canvas reconstruction of santeewx's Circe edit, with red wine, a dripping moon, chains and hanging type.",
  dependencies: [],
  registryDependencies: [],
  files: [
    { path: "src/registry/circe/Circe.tsx", target: "components/circe/Circe.tsx", type: "registry:component" },
    ...["circe-engine.js", "circe-engine.d.ts", "scenes.js", "resources.js", "music.js", "circe.css", "FONT-LICENSES.txt", "CREDITS.md"].map(file => ({
      path: `src/registry/circe/${file}`, target: `components/circe/${file}`, type: "registry:file" as const,
    })),
  ],
} satisfies RegistryItem;

export const motionCatalogItems = [{
  component: circe,
  addedAt: "2026-11-30",
  keywords: ["motion", "animation", "canvas", "film", "Circe", "santeewx", "Zak Azoury", "typography", "wine", "moon", "chains", "bloom", "grain"],
  seoDescription: "Watch a live Canvas reconstruction of Circe, the edit by santeewx. Scrub the complete sequence and enable the original music by Zak Azoury.",
  attribution: { name: "santeewx", url: "https://www.instagram.com/santeewx/", source: "https://www.instagram.com/reel/DfqzK79hh1A/" },
  media: {
    thumbnail: { src: "/media/circe.jpg", alt: "A red eye expanding into a glowing pink moon in the Circe Canvas reconstruction.", width: 720, height: 720, type: "image/jpeg" },
    video: { src: "/media/circe.mp4", width: 720, height: 720, type: "video/mp4", duration: 4.75 },
  },
}] satisfies CatalogItem[];
