import type { RegistryItem } from "shadcn/schema";
import type { CatalogItem } from "./catalog";

export const solasTF = {
  name: "solas-tf" as const,
  type: "registry:component",
  title: "Solas TF",
  description: "A variable Gothic typeface with an eight-ray sun on i, a tilted crescent on j, a diagonal o and a raised zero-width star.",
  dependencies: [],
  registryDependencies: [],
  files: [
    { path: "src/registry/solas-tf/web/SolasSpecimen.tsx", target: "components/solas-tf/SolasSpecimen.tsx", type: "registry:component" },
    { path: "src/registry/solas-tf/web/solas-tf.css", target: "components/solas-tf/solas-tf.css", type: "registry:file" },
  ],
} satisfies RegistryItem;

export const fontCatalogItems = [{
  component: solasTF,
  addedAt: "2026-12-13",
  keywords: ["font", "typeface", "gothic", "blackletter", "variable", "typography", "sun", "moon", "crescent", "animation", "star", "rhythm", "wordmark", "solas"],
  seoDescription: "Try Solas TF, a variable Gothic typeface by maynkudu. Edit the text, animate the eight-ray sun and tilted crescent with Rhythm, or insert its raised star at the cursor.",
  media: {
    thumbnail: { src: "/media/solas-tf.jpg", alt: "Solas TF lettering with an eight-ray sun, tilted crescent moon, diagonal o and raised star.", width: 720, height: 450, type: "image/jpeg" },
    video: { src: "/media/solas-tf.mp4", width: 720, height: 450, type: "video/mp4", duration: 4.6 },
  },
}] satisfies CatalogItem[];
