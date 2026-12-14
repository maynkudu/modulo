import type { RegistryItem } from "shadcn/schema";

const files = [
  "art/assets.json",
  "art/route.ts",
  "brush.tsx",
  "client.tsx",
  "controls.tsx",
  "cursor.tsx",
  "disc.ts",
  "edit-sequence.ts",
  "eye-art.ts",
  "eye-edit.tsx",
  "page.tsx",
  "photos.md",
  "play.tsx",
  "playback.ts",
  "player-motion.css",
  "player.tsx",
  "pocket.css",
  "pocket.tsx",
  "print.ts",
  "projects.tsx",
  "routes/page.tsx",
  "score-worker.ts",
  "sound-edit.ts",
  "studio.css",
  "studio.tsx",
  "work.ts",
];

export const pocket = {
  name: "pocket" as const,
  type: "registry:page",
  title: "Pocket",
  description: "Explore Mayank's projects on a pocket player and make a poster in Print studio.",
  dependencies: ["gsap@^3.15.1", "lenis@^1.3.27", "runeicons-react@^0.1.1", "pixel-colors@1.1.0", "@maynkudu/hooks@0.11.0"],
  registryDependencies: [],
  files: files.map(file => ({
    path: "src/registry/pocket/" + file,
    target: file === "art/route.ts" ? "app/pocket-assets/[name]/route.ts"
      : file === "art/assets.json" ? "app/pocket-assets/[name]/assets.json"
      : "app/pocket/" + file.replace("routes/", "[...slug]/"),
    type: "registry:file" as const,
  })),
} satisfies RegistryItem;
