import type { RegistryItem } from "shadcn/schema";

export const sceneryFooter = {
  name: "scenery-footer" as const,
  type: "registry:component",
  title: "Scenery footer",
  description: "Painted landscapes with a wordmark behind the terrain, interactive dithering and a day-to-night cycle.",
  dependencies: [],
  registryDependencies: [],
  files: [
    { path: "src/registry/scenery-footer/assets/template/ValleyFooter.tsx", target: "components/scenery-footer/ValleyFooter.tsx", type: "registry:component" },
    ...["valley-scene.ts", "valley-assets.ts", "scenery-art.ts", "painting-palettes.ts", "scenery-presets.ts", "scenery-static.ts"].map(name => ({
      path: `src/registry/scenery-footer/assets/template/${name}`, target: `components/scenery-footer/${name}`, type: "registry:lib" as const,
    })),
    ...["valley-fonts.css", "valley-footer.css"].map(name => ({
      path: `src/registry/scenery-footer/assets/template/${name}`, target: `components/scenery-footer/${name}`, type: "registry:file" as const,
    })),
    { path: "src/registry/scenery-footer/references/provenance.md", target: "components/scenery-footer/PROVENANCE.md", type: "registry:file" },
    { path: "src/registry/scenery-footer/references/artwork-sources.json", target: "components/scenery-footer/artwork-sources.json", type: "registry:file" },
  ],
} satisfies RegistryItem;
