import type { RegistryItem } from "shadcn/schema";

const runtimeFiles = [
  "engine/layered-raster.ts", "engine/motor-audio.ts", "engine/motor-synth.ts",
  "engine/sprite-stack.ts", "engine/surface-vehicle.ts", "engine/terrain-grid.ts",
  "engine/vehicle-simulation.ts", "engine/world-collision.ts", "game/delivery-session.ts", "game/driving-world.ts",
  "game/engine-voices.ts", "game/garage-artwork.ts", "game/layered-world.ts",
  "game/race-artwork.ts", "game/race-pilot.ts", "game/race-session.ts",
  "game/race-track.ts", "game/racer-content.ts", "game/session-contract.ts",
  "game/switchback-markup.ts", "game/world-assets.ts", "game/world-layout.ts", "game/world-terrain.ts",
  "mount-switchback.ts",
];

/** Metadata and install paths only. Implementation comes from the private source pin. */
export const spriteRacer = {
  name: "sprite-racer",
  type: "registry:block",
  title: "Switchback",
  description: "A sprite-stacked driving game with six cars, five circuits and a drift yard.",
  dependencies: [],
  registryDependencies: [],
  files: [
    ...runtimeFiles.map(path => ({ path: `src/registry/sprite-racer/${path}`, target: `components/sprite-racer/${path}`, type: "registry:lib" as const })),
    { path: "src/registry/sprite-racer/SwitchbackPage.tsx", target: "components/sprite-racer/SwitchbackPage.tsx", type: "registry:component" },
    { path: "src/registry/sprite-racer/switchback.css", target: "components/sprite-racer/switchback.css", type: "registry:file" },
    { path: "src/registry/sprite-racer/sprite-racer.manifest.json", target: "components/sprite-racer/sprite-racer.manifest.json", type: "registry:file" },
    { path: "src/registry/sprite-racer/verify-game.mjs", target: "components/sprite-racer/verify-game.mjs", type: "registry:file" },
    { path: "src/registry/sprite-racer/page.tsx", target: "app/switchback/page.tsx", type: "registry:page" },
  ],
} satisfies RegistryItem;

export const cubeArchive = {
  name: "cube-archive",
  type: "registry:block",
  title: "Cube Archive",
  description: "A portfolio page where projects turn through a cube selector and open into full-width case views.",
  dependencies: [],
  registryDependencies: [],
  files: [
    { path: "src/registry/cube-archive/CubeArchivePage.tsx", target: "components/cube-archive/CubeArchivePage.tsx", type: "registry:component" },
    { path: "src/registry/cube-archive/types.ts", target: "components/cube-archive/types.ts", type: "registry:lib" },
    { path: "src/registry/cube-archive/cube-archive.module.css", target: "components/cube-archive/cube-archive.module.css", type: "registry:file" },
    { path: "src/registry/cube-archive/example-projects.ts", target: "components/cube-archive/example-projects.ts", type: "registry:lib" },
    { path: "src/registry/cube-archive/README.md", target: "components/cube-archive/README.md", type: "registry:file" },
    { path: "src/registry/cube-archive/page.tsx", target: "app/cube-archive/page.tsx", type: "registry:page" },
  ],
} satisfies RegistryItem;

export const pond = {
  name: "pond",
  type: "registry:block",
  title: "Pond",
  description: "A personal portfolio beneath a pond, with swimming fish, project previews, experience and a butterfly that flies and returns.",
  dependencies: [],
  registryDependencies: [],
  files: [
    { path: "src/registry/pond/PondPortfolio.tsx", target: "components/pond/PondPortfolio.tsx", type: "registry:component" },
    ...["types.ts", "pond-document.ts", "pond-runtime.ts", "pond-styles.ts", "pond-water.ts", "pond-enhancements.ts", "pond-garden.ts", "pond-project-media.ts"].map(file => ({
      path: `src/registry/pond/${file}`, target: `components/pond/${file}`, type: "registry:lib" as const,
    })),
    ...["README.md", "INTER_OFL.txt", "LORA_OFL.txt", "verify-source.mjs"].map(file => ({
      path: `src/registry/pond/${file}`, target: `components/pond/${file}`, type: "registry:file" as const,
    })),
    { path: "src/registry/pond/page.tsx", target: "app/pond/page.tsx", type: "registry:page" },
  ],
} satisfies RegistryItem;

export const cloudcoil = {
  name: "cloudcoil" as const,
  type: "registry:page",
  title: "Cloudcoil",
  description: "Stretch a cloud dragon between floating islands and collect pearls on the way to the summit.",
  dependencies: [],
  registryDependencies: [],
  files: [
    { path: "src/registry/cloudcoil/page.tsx", target: "app/cloudcoil/page.tsx", type: "registry:page" },
    { path: "src/registry/cloudcoil/Cloudcoil.tsx", target: "app/cloudcoil/Cloudcoil.tsx", type: "registry:component" },
    ...["art.js", "dragon.js", "game.js", "game.d.ts", "pixels.js", "props.js", "valley.js", "cloudcoil.css"].map(file => ({
      path: "src/registry/cloudcoil/" + file, target: "app/cloudcoil/" + file, type: "registry:file" as const,
    })),
  ],
} satisfies RegistryItem;

/** Metadata and install paths only. Implementation comes from the private source pin. */
export const lowSeason = {
  name: "low-season",
  type: "registry:page",
  title: "Low Season",
  description: "An imagined listening bar with a record selector and a scroll-lit wine cellar.",
  dependencies: ["three@^0.186.0", "@types/three@^0.186.0", "gsap@^3.15.1", "lenis@^1.3.27"],
  registryDependencies: [],
  files: [
    { path: "src/registry/low-season/page.tsx", target: "app/low-season/page.tsx", type: "registry:page" },
    { path: "src/registry/low-season/LowSeasonPage.tsx", target: "app/low-season/LowSeasonPage.tsx", type: "registry:component" },
    { path: "src/registry/low-season/cellar.ts", target: "app/low-season/cellar.ts", type: "registry:lib" },
    { path: "src/registry/low-season/low-season.css", target: "app/low-season/low-season.css", type: "registry:file" },
    { path: "src/registry/low-season/README.md", target: "app/low-season/README.md", type: "registry:file" },
    { path: "src/registry/low-season/CREDITS.md", target: "app/low-season/CREDITS.md", type: "registry:file" },
  ],
} satisfies RegistryItem;
