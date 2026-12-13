import type { RegistryItem } from "shadcn/schema";
import type { CatalogItem } from "./catalog";

function component<const Name extends string>(name: Name, title: string, description: string, entry: string, assets: string[]) {
  return {
    name, title, description,
    type: "registry:component",
    dependencies: [],
    registryDependencies: [],
    files: [entry, name + ".js", name + ".d.ts", name + ".css", ...assets].map(file => ({
      path: `src/registry/${name}/${file}`,
      target: `components/${name}/${file}`,
      type: file === entry ? "registry:component" as const : "registry:file" as const,
    })),
  } satisfies RegistryItem;
}

export const floatingActionDock = component(
  "floating-action-dock", "Floating action dock",
  "Four tabs share a floating bar that opens into a Create menu.",
  "FloatingActionDock.tsx", ["LICENSES.txt"],
);

export const motionControls = component(
  "motion-controls", "Motion controls",
  "Six small interactions for changing a view, choosing a category, tracking progress and more.",
  "MotionControls.tsx", ["LICENSES.txt"],
);

export const formaVisualizer = component(
  "forma-visualizer", "Forma visualizer",
  "A tabletop visualizer with three ribbon patterns and a depth dial.",
  "FormaVisualizer.tsx", [],
);

export const interactionCatalogItems = [
  {
    component: floatingActionDock,
    addedAt: "2026-12-13",
    keywords: ["navigation","dock","SVG","icons","create","tabs"],
    seoDescription: "Switch tabs to draw a new pattern of dots, then open the Create menu to try the animated video, short, live and post icons.",
    attribution: { name: "Rakibul Hasan", url: "https://x.com/uxwithrakibul", source: "https://x.com/uxwithrakibul/status/2124863027447205899" },
    media: {
      thumbnail: { src: "/media/floating-action-dock.jpg", alt: "A violet field of dots above the Home, Discover, Inbox and You tabs and a round Create button.", width: 720, height: 526, type: "image/jpeg" },
      video: { src: "/media/floating-action-dock.mp4", width: 720, height: 526, type: "video/mp4", duration: 5 },
    },
  },
  {
    component: motionControls,
    addedAt: "2026-12-13",
    keywords: ["buttons","motion","stepper","link","select","toggle"],
    seoDescription: "Try six animated controls, including a grid and list switch, a folder picker, a progress bar, a follow button, a portfolio link and two plus and minus keys.",
    attribution: { name: "uixamjad", url: "https://x.com/uixamjad", source: "https://x.com/uixamjad/status/2131787026139873711" },
    media: {
      thumbnail: { src: "/media/motion-controls.jpg", alt: "A grid of violet controls with three dot studies, a folder, a progress bar and two plus keys.", width: 720, height: 614, type: "image/jpeg" },
      video: { src: "/media/motion-controls.mp4", width: 720, height: 614, type: "video/mp4", duration: 5 },
    },
  },
  {
    component: formaVisualizer,
    addedAt: "2026-12-13",
    keywords: ["visualizer","canvas","ribbons","dial","Pulse","Drift","Bloom"],
    seoDescription: "Switch between Pulse, Drift and Bloom, adjust each pattern with the depth dial and zoom into the moving ribbons in fullscreen.",
    attribution: { name: "Guanmo", url: "https://x.com/guanmo_ai", source: "https://x.com/guanmo_ai/status/2131925823531950403" },
    media: {
      thumbnail: { src: "/media/forma-visualizer.jpg", alt: "An orange ribbon coils across the black display of a silver Forma visualizer.", width: 720, height: 540, type: "image/jpeg" },
      video: { src: "/media/forma-visualizer.mp4", width: 720, height: 540, type: "video/mp4", duration: 5 },
    },
  },
] satisfies CatalogItem[];
