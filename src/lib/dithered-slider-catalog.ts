import type { RegistryItem } from "shadcn/schema";
import type { CatalogItem } from "./catalog";

/** Private source paths; implementation contents stay out of public metadata. */
export const ditheredSlider = {
  name: "dithered-slider" as const,
  type: "registry:component",
  title: "Dithered Slider",
  description: "A draggable sun becomes a textured moon as pixels, letters and the sunset icon morph into night.",
  dependencies: [],
  registryDependencies: [],
  files: [
    { path: "src/registry/dithered-slider/DitheredSlider.tsx", target: "components/dithered-slider/DitheredSlider.tsx", type: "registry:component" },
    ...["dithered-slider-engine.js", "dithered-slider-engine.d.ts", "dithered-celestial.js", "dithered-moon.js", "dithered-stars.json", "dithered-slider.css", "CREDITS.md", "README.md"].map(file => ({
      path: `src/registry/dithered-slider/${file}`, target: `components/dithered-slider/${file}`, type: "registry:file" as const,
    })),
  ],
} satisfies RegistryItem;

/** One Components entry with a six-second reversible preview loop. */
export const ditheredSliderCatalogItem = {
  component: ditheredSlider,
  addedAt: "2026-12-12",
  keywords: ["slider", "dither", "day", "night", "moon", "sun", "morph", "canvas", "React"],
  seoDescription: "A continuous React day-to-night slider with a textured moon, per-letter morphs, a reversible sunrise icon, keyboard controls and reduced motion.",
  attribution: { name: "Aaditya Chowdhury", url: "https://x.com/AadiChowdhury7", source: "https://x.com/AadiChowdhury7/status/2131671995515592874" },
  media: {
    thumbnail: { src: "/media/dithered-slider.jpg", alt: "A cream sun slider becoming a textured crescent beneath morphing Light and Dark text.", width: 720, height: 720, type: "image/jpeg" },
    video: { src: "/media/dithered-slider.mp4", width: 720, height: 720, type: "video/mp4", duration: 6 },
  },
} satisfies CatalogItem;
