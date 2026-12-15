import type { RegistryItem } from "shadcn/schema";

const files = [
  "garden.js", "garden.css", "journal.js", "blooms.js", "boats.js", "chimes.js",
  "cranes.js", "festival.js", "fetch.js", "fox.js", "landmarks.js", "landscape.js",
  "maple.js", "path.js", "pond.js", "skylight.js", "traveler.js", "waves.js",
];

export const fallowlight = {
  name: "fallowlight" as const,
  type: "registry:page",
  title: "Fallowlight",
  description: "Find three lost fox cubs in a floating garden and lead them through the moon gate.",
  dependencies: ["three@0.186.0"],
  registryDependencies: [],
  files: [
    { path: "src/registry/fallowlight/page.tsx", target: "app/fallowlight/page.tsx", type: "registry:page" },
    { path: "src/registry/fallowlight/FallowlightPage.tsx", target: "app/fallowlight/FallowlightPage.tsx", type: "registry:component" },
    ...files.map(file => ({
      path: `src/registry/fallowlight/${file}`,
      target: `app/fallowlight/${file}`,
      type: "registry:file" as const,
    })),
  ],
} satisfies RegistryItem;
