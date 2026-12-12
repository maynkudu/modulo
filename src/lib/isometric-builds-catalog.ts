import type { RegistryItem } from "shadcn/schema";
import type { CatalogItem } from "./catalog";

const skillFiles = [
  "SKILL.md", "agents/openai.yaml", "references/construction.md", "references/rendering.md",
  "references/physics-performance.md", "references/source-study.md", "references/example-prompts.md", "assets/construction.mjs", "assets/mechanics.mjs", "assets/player-bridge.js",
  "assets/examples/shared/pixel-engine.js", "assets/examples/shared/scene-runtime.js", "assets/examples/shared/shell.html",
  "assets/examples/shared/LICENSE-pixel-plays", "assets/examples/lighthouse/scene.js", "assets/examples/lighthouse/index.html",
  "assets/examples/observatory/scene.js", "assets/examples/observatory/index.html", "assets/examples/watermill/index.html",
  "assets/examples/watermill/engine.js", "assets/examples/watermill/artwork.js", "assets/examples/watermill/river.js",
  "assets/examples/watermill/ecology.js", "assets/examples/watermill/runtime.js", "assets/examples/watermill/LICENSE-pixel-plays",
];

export const isometricBuilds = {
  name: "isometric-builds" as const,
  type: "registry:block",
  title: "Isometric builds",
  description: "A skill for miniature worlds that grow, build from the ground up, and keep moving. Three playable examples.",
  dependencies: [],
  registryDependencies: [],
  files: [
    ...skillFiles.map(file => ({ path: "src/registry/isometric-builds/" + file, target: "~/.agents/skills/isometric-builds/" + file, type: "registry:file" as const })),
    { path: "src/registry/isometric-builds/IsometricBuilds.tsx", target: "components/isometric-builds/IsometricBuilds.tsx", type: "registry:component" },
    { path: "src/registry/isometric-builds/scene-documents.ts", target: "components/isometric-builds/scene-documents.ts", type: "registry:lib" },
    { path: "src/registry/isometric-builds/scripts/pack-documents.mjs", target: "~/.agents/skills/isometric-builds/scripts/pack-documents.mjs", type: "registry:file" },
  ],
} satisfies RegistryItem;

export const isometricBuildsCatalogItems = [{
  component: isometricBuilds,
  addedAt: "2026-12-12",
  keywords: ["skill", "isometric", "2.5d", "pixel", "construction", "scaffolding", "diorama", "watermill", "lighthouse", "observatory"],
  seoDescription: "Build animated isometric worlds from an idea. Explore a watermill, coastal lighthouse and woodland observatory with staged construction, wildlife and independent motion controls.",
  attribution: { name: "Ani", url: "https://x.com/anikrisn", source: "https://x.com/anikrisn/status/2131736321294995573" },
  media: {
    thumbnail: { src: "/media/isometric-builds.jpg", width: 720, height: 480, type: "image/jpeg", alt: "A textured pixel watermill beside a recessed river, surrounded by woodland and wildlife." },
    video: { src: "/media/isometric-builds.mp4", width: 720, height: 480, type: "video/mp4", duration: 5.5 },
  },
}] satisfies CatalogItem[];
