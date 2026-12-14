import { pocket } from "./pocket-catalog";
import { morphingReplyBar, pullToSearch, particleReveal, rippleTransition, pullThemeChanger } from "./reference-components";
export { morphingReplyBar, pullToSearch, particleReveal, rippleTransition, pullThemeChanger } from "./reference-components";
import type { RegistryItem } from "shadcn/schema";
import type { PageGroup } from "./page-groups";
import { refractiveCarouselCatalogItem, inkBleedCatalogItem, summitPortfolioCatalogItem } from "./reference-modules-catalog";
import { xernia, episode } from "./store-catalog";
import { interactionCatalogItems } from "./interaction-catalog";
import { ditheredSliderCatalogItem } from "./dithered-slider-catalog";
export { ditheredSlider } from "./dithered-slider-catalog";
import { sceneryFooter } from "./scenery-footer-catalog";
export { sceneryFooter } from "./scenery-footer-catalog";
import { cubeArchive, spriteRacer, provingGround, pond, cloudcoil } from "./page-catalog";
import { motionCatalogItems } from "./motion-catalog";
import { fontCatalogItems } from "./font-catalog";
export { fontCatalogItems, solasTF } from "./font-catalog";
import { isometricBuildsCatalogItems } from "./isometric-builds-catalog";
export { cubeArchive, spriteRacer, provingGround, pond, cloudcoil } from "./page-catalog";
export { circe, motionCatalogItems } from "./motion-catalog";

export const interactiveArt = {
  name: "interactive-art" as const,
  type: "registry:component",
  title: "Interactive art",
  description:
    "A growing lotus garden with flexible stems, a day and night cycle, and PNG layer exports.",
  dependencies: [],
  registryDependencies: [],
  files: [
    {
      path: "src/registry/interactive-art/examples/GardenCanvas.tsx",
      target: "components/interactive-art/examples/GardenCanvas.tsx",
      type: "registry:component",
    },
    {
      path: "src/registry/interactive-art/scenes/garden.ts",
      target: "components/interactive-art/scenes/garden.ts",
      type: "registry:lib",
    },
    {
      path: "src/registry/interactive-art/engine/runtime.ts",
      target: "components/interactive-art/engine/runtime.ts",
      type: "registry:lib",
    },
    {
      path: "src/registry/interactive-art/engine/elastic.ts",
      target: "components/interactive-art/engine/elastic.ts",
      type: "registry:lib",
    },
    {
      path: "src/registry/interactive-art/engine/math.ts",
      target: "components/interactive-art/engine/math.ts",
      type: "registry:lib",
    },
    {
      path: "src/registry/interactive-art/engine/scene.css",
      target: "components/interactive-art/engine/scene.css",
      type: "registry:file",
    },
  ],
} satisfies RegistryItem;

export const rootInfection = {
  name: "root-infection" as const,
  type: "registry:component",
  title: "Root Infection",
  description: "Stay still. Roots grow from your cursor and spread across the page.",
  dependencies: [],
  registryDependencies: [],
  files: [
    { path: "src/registry/root-infection/RootInfection.tsx", target: "components/root-infection/RootInfection.tsx", type: "registry:component" },
    { path: "src/registry/root-infection/types.ts", target: "components/root-infection/types.ts", type: "registry:lib" },
    { path: "src/registry/root-infection/engine/runtime.ts", target: "components/root-infection/engine/runtime.ts", type: "registry:lib" },
    { path: "src/registry/root-infection/engine/world.ts", target: "components/root-infection/engine/world.ts", type: "registry:lib" },
    { path: "src/registry/root-infection/engine/particles.ts", target: "components/root-infection/engine/particles.ts", type: "registry:lib" },
    { path: "src/registry/root-infection/engine/spatial-hash.ts", target: "components/root-infection/engine/spatial-hash.ts", type: "registry:lib" },
    { path: "src/registry/root-infection/engine/collision-field.ts", target: "components/root-infection/engine/collision-field.ts", type: "registry:lib" },
    { path: "src/registry/root-infection/rendering/renderer.ts", target: "components/root-infection/rendering/renderer.ts", type: "registry:lib" },
    { path: "src/registry/root-infection/rendering/root-geometry.ts", target: "components/root-infection/rendering/root-geometry.ts", type: "registry:lib" },
    { path: "src/registry/root-infection/audio/sound-engine.ts", target: "components/root-infection/audio/sound-engine.ts", type: "registry:lib" },
  ],
} satisfies RegistryItem;

export const nilkamal = {
  name: "nilkamal" as const,
  type: "registry:component",
  title: "Nilkamal",
  description: "A blue lotus on a living pond. Rain, storms, snow, and ice change the scene.",
  dependencies: [],
  registryDependencies: [],
  files: [
    { path: "src/registry/nilkamal/Nilkamal.tsx", target: "components/nilkamal/Nilkamal.tsx", type: "registry:component" },
    { path: "src/registry/nilkamal/create-nilkamal.ts", target: "components/nilkamal/create-nilkamal.ts", type: "registry:lib" },
    { path: "src/registry/nilkamal/scene.ts", target: "components/nilkamal/scene.ts", type: "registry:lib" },
    { path: "src/registry/nilkamal/lotus.ts", target: "components/nilkamal/lotus.ts", type: "registry:lib" },
    { path: "src/registry/nilkamal/weather.ts", target: "components/nilkamal/weather.ts", type: "registry:lib" },
    { path: "src/registry/nilkamal/audio.ts", target: "components/nilkamal/audio.ts", type: "registry:lib" },
    { path: "src/registry/nilkamal/engine/runtime.ts", target: "components/nilkamal/engine/runtime.ts", type: "registry:lib" },
    { path: "src/registry/nilkamal/engine/elastic.ts", target: "components/nilkamal/engine/elastic.ts", type: "registry:lib" },
    { path: "src/registry/nilkamal/engine/math.ts", target: "components/nilkamal/engine/math.ts", type: "registry:lib" },
    { path: "src/registry/nilkamal/scene.css", target: "components/nilkamal/scene.css", type: "registry:file" },
  ],
} satisfies RegistryItem;

export const diwali26 = {
  name: "diwali-26" as const,
  type: "registry:component",
  title: "Diwali/26",
  description: "Lotus rangoli beneath a night sky. Launch floral bursts, DIWALI and 2026 with a click.",
  dependencies: [],
  registryDependencies: [],
  files: [
    { path: "src/registry/diwali-26/Diwali26.tsx", target: "components/diwali-26/Diwali26.tsx", type: "registry:component" },
    { path: "src/registry/diwali-26/create-diwali-26.ts", target: "components/diwali-26/create-diwali-26.ts", type: "registry:lib" },
    { path: "src/registry/diwali-26/artwork.ts", target: "components/diwali-26/artwork.ts", type: "registry:lib" },
    { path: "src/registry/diwali-26/fireworks.ts", target: "components/diwali-26/fireworks.ts", type: "registry:lib" },
    { path: "src/registry/diwali-26/audio.ts", target: "components/diwali-26/audio.ts", type: "registry:lib" },
    { path: "src/registry/diwali-26/types.ts", target: "components/diwali-26/types.ts", type: "registry:lib" },
    { path: "src/registry/diwali-26/scene.css", target: "components/diwali-26/scene.css", type: "registry:file" },
  ],
} satisfies RegistryItem;

export const texturedGlass = {
  name: "textured-glass" as const,
  type: "registry:component",
  title: "Textured glass",
  description: "Textured glass with image depth, mouse parallax, and adjustable focus.",
  dependencies: ["three@^0.186.0", "@types/three@^0.186.0", "@huggingface/transformers@3.8.1"],
  registryDependencies: [],
  files: [
    { path: "src/registry/textured-glass/TexturedGlass.tsx", target: "components/textured-glass/TexturedGlass.tsx", type: "registry:component" },
    { path: "src/registry/textured-glass/create-textured-glass.ts", target: "components/textured-glass/create-textured-glass.ts", type: "registry:lib" },
    { path: "src/registry/textured-glass/shaders.ts", target: "components/textured-glass/shaders.ts", type: "registry:lib" },
    { path: "src/registry/textured-glass/scene.css", target: "components/textured-glass/scene.css", type: "registry:file" },
    { path: "src/registry/textured-glass/depth-estimation.ts", target: "components/textured-glass/depth-estimation.ts", type: "registry:lib" },
    { path: "src/registry/textured-glass/depth-worker.ts", target: "components/textured-glass/depth-worker.ts", type: "registry:lib" },
  ],
} satisfies RegistryItem;

/** Refraction, reflection, dispersion, and frosting over a rendered scene. */
export const liquidGlass = {
  name: "liquid-glass" as const,
  type: "registry:component",
  title: "Liquid Glass",
  description: "A WebGL lens that refracts, reflects, and softens typography or images beneath the glass.",
  dependencies: [],
  registryDependencies: [],
  files: [
    { path: "src/registry/liquid-glass/liquid-glass.tsx", target: "components/liquid-glass/liquid-glass.tsx", type: "registry:component" },
    { path: "src/registry/liquid-glass/liquid-glass-engine.ts", target: "components/liquid-glass/liquid-glass-engine.ts", type: "registry:lib" },
    { path: "src/registry/liquid-glass/liquid-glass-shaders.ts", target: "components/liquid-glass/liquid-glass-shaders.ts", type: "registry:lib" },
    { path: "src/registry/liquid-glass/liquid-glass.module.css", target: "components/liquid-glass/liquid-glass.module.css", type: "registry:file" },
  ],
} satisfies RegistryItem;

export const game2048 = {
  name: "2048" as const,
  type: "registry:component",
  title: "2048",
  description: "2048 with grayscale tiles, animated score meters, and merge sounds.",
  dependencies: ["runeicons-react@^0.1.0"],
  registryDependencies: [],
  files: [
    { path: "src/registry/2048/Game2048.tsx", target: "components/2048/Game2048.tsx", type: "registry:component" },
    { path: "src/registry/2048/create-game.ts", target: "components/2048/create-game.ts", type: "registry:lib" },
    { path: "src/registry/2048/motion.ts", target: "components/2048/motion.ts", type: "registry:lib" },
    { path: "src/registry/2048/game.ts", target: "components/2048/game.ts", type: "registry:lib" },
    { path: "src/registry/2048/audio.ts", target: "components/2048/audio.ts", type: "registry:lib" },
    { path: "src/registry/2048/game.css", target: "components/2048/game.css", type: "registry:file" },
  ],
} satisfies RegistryItem;

export const harmonium = {
  name: "harmonium" as const,
  type: "registry:block",
  title: "Harmonium",
  description: "Play a harmonium, learn notes, or practice Arz Kiya Hai in time with a metronome.",
  dependencies: ["runeicons-react@^0.1.1"],
  registryDependencies: [],
  files: [
    { path: "src/registry/harmonium/Harmonium.tsx", target: "components/harmonium/Harmonium.tsx", type: "registry:component" },
    ...["audio.ts", "reverb.ts", "score.ts", "midi.ts", "transport.ts", "keyboard.ts", "notes-canvas.ts", "lessons.ts", "lesson-timing.ts", "font.css"].map(file => ({
      path: `src/registry/harmonium/${file}`, target: `components/harmonium/${file}`, type: "registry:lib" as const,
    })),
    { path: "src/registry/harmonium/harmonium.css", target: "components/harmonium/harmonium.css", type: "registry:file" },
    { path: "src/registry/harmonium/FONT_LICENSE.txt", target: "components/harmonium/FONT_LICENSE.txt", type: "registry:file" },
    { path: "src/registry/harmonium/CREDITS.md", target: "components/harmonium/CREDITS.md", type: "registry:file" },
    { path: "src/registry/harmonium/page.tsx", target: "app/harmonium/page.tsx", type: "registry:page" },
  ],
} satisfies RegistryItem;

export const elasticSlider = {
  name: "elastic-slider" as const,
  type: "registry:component",
  title: "Elastic slider",
  description: "A bounded slider with elastic endpoint stretch, rigid content, and interruptible settling.",
  dependencies: [],
  registryDependencies: [],
  files: [
    { path: "src/registry/elastic-slider/ElasticSlider.tsx", target: "components/elastic-slider/ElasticSlider.tsx", type: "registry:component" },
    { path: "src/registry/elastic-slider/create-elastic-slider.ts", target: "components/elastic-slider/create-elastic-slider.ts", type: "registry:lib" },
    { path: "src/registry/elastic-slider/slider-math.ts", target: "components/elastic-slider/slider-math.ts", type: "registry:lib" },
    { path: "src/registry/elastic-slider/elastic-slider.css", target: "components/elastic-slider/elastic-slider.css", type: "registry:file" },
  ],
} satisfies RegistryItem;

export const snapRail = {
  name: "snap-rail" as const,
  type: "registry:component",
  title: "Snap rail",
  description: "A draggable rail with velocity-projected detents and continuous spring retargeting.",
  dependencies: [],
  registryDependencies: [],
  files: [
    { path: "src/registry/snap-rail/SnapRail.tsx", target: "components/snap-rail/SnapRail.tsx", type: "registry:component" },
    { path: "src/registry/snap-rail/create-snap-rail.ts", target: "components/snap-rail/create-snap-rail.ts", type: "registry:lib" },
    { path: "src/registry/snap-rail/motion.ts", target: "components/snap-rail/motion.ts", type: "registry:lib" },
    { path: "src/registry/snap-rail/snap-rail.css", target: "components/snap-rail/snap-rail.css", type: "registry:file" },
  ],
} satisfies RegistryItem;

export const liquidCluster = {
  name: "liquid-cluster" as const,
  type: "registry:component",
  title: "Apple Liquid Cluster",
  description: "A notification that splits into a card and Clear button through a liquid seam.",
  dependencies: [],
  registryDependencies: [],
  files: [
    { path: "src/registry/liquid-cluster/LiquidCluster.tsx", target: "components/liquid-cluster/LiquidCluster.tsx", type: "registry:component" },
    { path: "src/registry/liquid-cluster/create-liquid-cluster.ts", target: "components/liquid-cluster/create-liquid-cluster.ts", type: "registry:lib" },
    { path: "src/registry/liquid-cluster/liquid-cluster.css", target: "components/liquid-cluster/liquid-cluster.css", type: "registry:file" },
  ],
} satisfies RegistryItem;

export const liquidAnimations = {
  name: "liquid-animations" as const,
  type: "registry:component",
  title: "Liquid Animations",
  description: "Menus, tooltips and controls with liquid growth, rigid content and interruptible motion.",
  dependencies: ["@base-ui/react@^1.9.0", "runeicons-react@^0.1.0"],
  registryDependencies: ["@modulo/elastic-slider"],
  files: [
    { path: "src/registry/liquid-animations/LiquidProvider.tsx", target: "components/liquid-animations/LiquidProvider.tsx", type: "registry:component" },
    { path: "src/registry/liquid-animations/LiquidSurface.tsx", target: "components/liquid-animations/LiquidSurface.tsx", type: "registry:component" },
    { path: "src/registry/liquid-animations/LiquidControls.tsx", target: "components/liquid-animations/LiquidControls.tsx", type: "registry:component" },
    { path: "src/registry/liquid-animations/LiquidTrack.tsx", target: "components/liquid-animations/LiquidTrack.tsx", type: "registry:component" },
    { path: "src/registry/liquid-animations/LiquidSlider.tsx", target: "components/liquid-animations/LiquidSlider.tsx", type: "registry:component" },
    { path: "src/registry/liquid-animations/LiquidScrollbar.tsx", target: "components/liquid-animations/LiquidScrollbar.tsx", type: "registry:component" },
    { path: "src/registry/liquid-animations/liquid-motion.ts", target: "components/liquid-animations/liquid-motion.ts", type: "registry:lib" },
    { path: "src/registry/liquid-animations/liquid-geometry.ts", target: "components/liquid-animations/liquid-geometry.ts", type: "registry:lib" },
    { path: "src/registry/liquid-animations/liquid-animations.css", target: "components/liquid-animations/liquid-animations.css", type: "registry:file" },
  ],
} satisfies RegistryItem;

export const logoRefraction = {
  name: "logo-refraction" as const,
  type: "registry:component",
  title: "Logo refraction",
  description: "Metallic light across the black field, with an iridescent sweep and outline glint on the n.",
  dependencies: [],
  registryDependencies: [],
  files: [
    { path: "src/registry/logo-refraction/LogoRefraction.tsx", target: "components/logo-refraction/LogoRefraction.tsx", type: "registry:component" },
    { path: "src/registry/logo-refraction/create-logo-refraction.ts", target: "components/logo-refraction/create-logo-refraction.ts", type: "registry:lib" },
    { path: "src/registry/logo-refraction/shaders.ts", target: "components/logo-refraction/shaders.ts", type: "registry:lib" },
    { path: "src/registry/logo-refraction/logo-refraction.css", target: "components/logo-refraction/logo-refraction.css", type: "registry:file" },
  ],
} satisfies RegistryItem;

export const overlayNavigation = {
  name: "overlay-navigation" as const,
  type: "registry:component",
  title: "Overlay navigation",
  description: "A fixed navbar and full-screen menu with rolling labels, image previews, and coordinated transitions.",
  dependencies: ["gsap@^3.15.1"],
  registryDependencies: [],
  files: [
    { path: "src/registry/overlay-navigation/OverlayNavigation.tsx", target: "components/overlay-navigation/OverlayNavigation.tsx", type: "registry:component" },
    { path: "src/registry/overlay-navigation/NavigationPanel.tsx", target: "components/overlay-navigation/NavigationPanel.tsx", type: "registry:component" },
    { path: "src/registry/overlay-navigation/navigation-context.tsx", target: "components/overlay-navigation/navigation-context.tsx", type: "registry:lib" },
    { path: "src/registry/overlay-navigation/IndiaTime.tsx", target: "components/overlay-navigation/IndiaTime.tsx", type: "registry:component" },
    { path: "src/registry/overlay-navigation/useReducedMotion.ts", target: "components/overlay-navigation/useReducedMotion.ts", type: "registry:lib" },
    { path: "src/registry/overlay-navigation/useNavigationFeedback.ts", target: "components/overlay-navigation/useNavigationFeedback.ts", type: "registry:lib" },
    { path: "src/registry/overlay-navigation/motion.ts", target: "components/overlay-navigation/motion.ts", type: "registry:lib" },
    { path: "src/registry/overlay-navigation/assets.ts", target: "components/overlay-navigation/assets.ts", type: "registry:lib" },
    { path: "src/registry/overlay-navigation/navigation.css", target: "components/overlay-navigation/navigation.css", type: "registry:file" },
  ],
} satisfies RegistryItem;

/** Installable scroll-driven typography with an SVG liquid filter. */
export const liquidTextReveal = {
  name: "liquid-text-reveal" as const,
  type: "registry:component",
  title: "Liquid Text Reveal",
  description: "Colored liquid shapes resolve into sharp text as you scroll. Scroll back to reverse the reveal.",
  dependencies: [],
  registryDependencies: [],
  files: [{ path: "src/registry/liquid-text-reveal/LiquidTextReveal.tsx", target: "components/liquid-text-reveal/LiquidTextReveal.tsx", type: "registry:component" }],
} satisfies RegistryItem;

/** Installable multi-step download feedback with caller-owned operation state. */
export const multiStepDownload = {
  name: "multi-step-download" as const,
  type: "registry:component",
  title: "Multi-step download",
  description: "A circular download button with an expanding progress ring, a moving arrow and a green success check.",
  dependencies: [],
  registryDependencies: [],
  files: [
    { path: "src/registry/multi-step-download/MultiStepDownload.tsx", target: "components/multi-step-download/MultiStepDownload.tsx", type: "registry:component" },
    { path: "src/registry/multi-step-download/multi-step-download.css", target: "components/multi-step-download/multi-step-download.css", type: "registry:file" },
  ],
} satisfies RegistryItem;

/** Caller-controlled operation states with a stationary animated light matrix. */
export const stateButtons = {
  name: "state-buttons" as const,
  type: "registry:component",
  title: "State buttons",
  description: "A customizable button for loading, thinking, pending, success and error states.",
  dependencies: [],
  registryDependencies: [],
  files: [
    { path: "src/registry/state-buttons/StateButton.tsx", target: "components/state-buttons/StateButton.tsx", type: "registry:component" },
    { path: "src/registry/state-buttons/state-matrix.ts", target: "components/state-buttons/state-matrix.ts", type: "registry:lib" },
    { path: "src/registry/state-buttons/state-button.css", target: "components/state-buttons/state-button.css", type: "registry:file" },
  ],
} satisfies RegistryItem;

export const particleFeatureCards = {
  name: "particle-feature-cards" as const,
  type: "registry:component",
  title: "Particle Feature Cards",
  description: "Four feature cards with symbol fields that glow around a pointer. Move, touch or focus each card to explore.",
  dependencies: [],
  registryDependencies: [],
  files: [
    { path: "src/registry/particle-feature-cards/ParticleFeatureCards.tsx", target: "components/particle-feature-cards/ParticleFeatureCards.tsx", type: "registry:component" },
    { path: "src/registry/particle-feature-cards/particle-feature-cards-engine.ts", target: "components/particle-feature-cards/particle-feature-cards-engine.ts", type: "registry:lib" },
    { path: "src/registry/particle-feature-cards/particle-scenes.ts", target: "components/particle-feature-cards/particle-scenes.ts", type: "registry:lib" },
    { path: "src/registry/particle-feature-cards/particle-feature-cards.css", target: "components/particle-feature-cards/particle-feature-cards.css", type: "registry:file" },
    ...["inference-atlas.png", "inference-residual.png", "routing-atlas.png", "routing-residual.png", "scaling-atlas.png", "scaling-residual.png", "security-atlas.png", "security-residual.png"].map(file => ({
      path: `src/registry/particle-feature-cards/assets/${file}`, target: `components/particle-feature-cards/assets/${file}`, type: "registry:file" as const,
    })),
  ],
} satisfies RegistryItem;

/** Animated loading state with caller-controlled outcomes and reduced motion. */
export const thinkingState = {
  name: "thinking-state" as const,
  type: "registry:component",
  title: "Thinking State",
  description: "A field of cells gathers into a summary and opens into an interactive history.",
  dependencies: [],
  registryDependencies: [],
  files: [
    { path: "src/registry/thinking-state/ThinkingState.tsx", target: "components/thinking-state/ThinkingState.tsx", type: "registry:component" },
    ...["create-thinking-state.ts", "thinking-state-types.ts", "thinking-state-markup.ts"].map(file => ({
      path: `src/registry/thinking-state/${file}`, target: `components/thinking-state/${file}`, type: "registry:lib" as const,
    })),
    { path: "src/registry/thinking-state/thinking-state.css", target: "components/thinking-state/thinking-state.css", type: "registry:file" },
    { path: "src/registry/thinking-state/InterVariable.woff2", target: "components/thinking-state/InterVariable.woff2", type: "registry:file" },
    { path: "src/registry/thinking-state/Inter-LICENSE.txt", target: "components/thinking-state/Inter-LICENSE.txt", type: "registry:file" },
    { path: "src/registry/thinking-state/CREDITS.md", target: "components/thinking-state/CREDITS.md", type: "registry:file" },
    { path: "src/registry/thinking-state/README.md", target: "components/thinking-state/README.md", type: "registry:file" },
  ],
} satisfies RegistryItem;

export const liquidInput = {
  name: "liquid-input" as const,
  type: "registry:component",
  title: "Aftertype",
  description: "A cursor that stretches, trails, and reshapes into the letters you type.",
  dependencies: [],
  registryDependencies: [],
  files: [
    { path: "src/registry/liquid-input/LiquidInput.tsx", target: "components/liquid-input/LiquidInput.tsx", type: "registry:component" },
    { path: "src/registry/liquid-input/liquid-renderer.ts", target: "components/liquid-input/liquid-renderer.ts", type: "registry:lib" },
    { path: "src/registry/liquid-input/liquid-morph.ts", target: "components/liquid-input/liquid-morph.ts", type: "registry:lib" },
    { path: "src/registry/liquid-input/liquid-filaments.ts", target: "components/liquid-input/liquid-filaments.ts", type: "registry:lib" },
    { path: "src/registry/liquid-input/ghost-trail.ts", target: "components/liquid-input/ghost-trail.ts", type: "registry:lib" },
    { path: "src/registry/liquid-input/glyph-contours.ts", target: "components/liquid-input/glyph-contours.ts", type: "registry:lib" },
    { path: "src/registry/liquid-input/liquid-input.css", target: "components/liquid-input/liquid-input.css", type: "registry:file" },
  ],
} satisfies RegistryItem;

export const geminiImagePreloader = {
  name: "gemini-image-preloader" as const,
  type: "registry:component",
  title: "Gemini image preloader",
  description: "RGB particles reveal a loaded image or gather into a question mark when loading fails.",
  dependencies: [],
  registryDependencies: [],
  files: [
    { path: "src/registry/gemini-image-preloader/ImagePreloader.tsx", target: "components/gemini-image-preloader/ImagePreloader.tsx", type: "registry:component" },
    ...["engine.ts", "shaders.ts", "mask.ts"].map(file => ({ path: `src/registry/gemini-image-preloader/${file}`, target: `components/gemini-image-preloader/${file}`, type: "registry:lib" as const })),
    ...["image-preloader.css", "CREDITS.md", "provenance.json", "README.md"].map(file => ({ path: `src/registry/gemini-image-preloader/${file}`, target: `components/gemini-image-preloader/${file}`, type: "registry:file" as const })),
  ],
} satisfies RegistryItem;

/** Date picker with bubble droplets and a connected liquid surface mode. */
export const liquidDatepicker = {
  name: "liquid-datepicker" as const,
  type: "registry:component",
  title: "Liquid datepicker",
  description: "A date picker with bubble droplets and a liquid surface that grows around the calendar.",
  dependencies: [],
  registryDependencies: [],
  files: [
    { path: "src/registry/liquid-datepicker/LiquidDatepicker.tsx", target: "components/liquid-datepicker/LiquidDatepicker.tsx", type: "registry:component" },
    { path: "src/registry/liquid-datepicker/bubble-morph.ts", target: "components/liquid-datepicker/bubble-morph.ts", type: "registry:lib" },
    { path: "src/registry/liquid-datepicker/calendar-layout.ts", target: "components/liquid-datepicker/calendar-layout.ts", type: "registry:lib" },
    { path: "src/registry/liquid-datepicker/bubble-keyframes.ts", target: "components/liquid-datepicker/bubble-keyframes.ts", type: "registry:lib" },
    { path: "src/registry/liquid-datepicker/liquid-datepicker.css", target: "components/liquid-datepicker/liquid-datepicker.css", type: "registry:file" },
  ],
} satisfies RegistryItem;

/** Pill download button that carries its own progress readout. */
export const inlineDownload = {
  name: "inline-download" as const,
  type: "registry:component",
  title: "Inline download",
  description: "A download button that fills with progress, counts up, then offers Open.",
  dependencies: [],
  registryDependencies: [],
  files: [
    { path: "src/registry/inline-download/InlineDownload.tsx", target: "components/inline-download/InlineDownload.tsx", type: "registry:component" },
    { path: "src/registry/inline-download/create-progress-track.ts", target: "components/inline-download/create-progress-track.ts", type: "registry:lib" },
    { path: "src/registry/inline-download/inline-download.css", target: "components/inline-download/inline-download.css", type: "registry:file" },
  ],
} satisfies RegistryItem;

/** Cursor-tracked spherical eye with modeled proximity eyelids. */
export const eyeSpice = {
  name: "eyespice" as const,
  type: "registry:component",
  title: "EyeSpice",
  description: "A textured 3D eye that follows your cursor and closes when you get too close.",
  dependencies: ["three@^0.186.0", "@types/three@^0.186.0"],
  registryDependencies: [],
  files: [
    { path: "src/registry/eyespice/EyeSpice.tsx", target: "components/eyespice/EyeSpice.tsx", type: "registry:component" },
    { path: "src/registry/eyespice/create-eyespice.ts", target: "components/eyespice/create-eyespice.ts", type: "registry:lib" },
    { path: "src/registry/eyespice/eye-material.ts", target: "components/eyespice/eye-material.ts", type: "registry:lib" },
    { path: "src/registry/eyespice/eye-lids.ts", target: "components/eyespice/eye-lids.ts", type: "registry:lib" },
    { path: "src/registry/eyespice/eye-motion.ts", target: "components/eyespice/eye-motion.ts", type: "registry:lib" },
    { path: "src/registry/eyespice/eye-surface-data.ts", target: "components/eyespice/eye-surface-data.ts", type: "registry:lib" },
    { path: "src/registry/eyespice/eyespice.css", target: "components/eyespice/eyespice.css", type: "registry:file" },
  ],
} satisfies RegistryItem;

function componentMedia({ name, alt, height = 630, duration = 4, outputHeight: requestedHeight, outputWidth = 720 }: {
  name: string;
  alt: string;
  height?: number;
  duration?: number;
  outputHeight?: number;
  outputWidth?: number;
}) {
  const outputHeight = requestedHeight ?? Math.round(height * .6 / 2) * 2;
  return {
    thumbnail: { src: `/media/${name}.jpg`, alt, width: outputWidth, height: outputHeight, type: "image/jpeg" },
    video: { src: `/media/${name}.mp4`, width: outputWidth, height: outputHeight, type: "video/mp4", duration },
  };
}

export type ComponentMedia = ReturnType<typeof componentMedia>;

export type CatalogItem = {
  component: RegistryItem;
  addedAt: string;
  keywords: string[];
  seoDescription: string;
  media: ComponentMedia;
  attribution?: { name: string; url: string; source: string };
  drivable?: {rig: "g90" | "gt3rs"; src: string};
};

export const cdCollection = {
  name: "cd-collection" as const,
  type: "registry:component",
  title: "CD collection",
  description: "Eight clear jewel cases arranged in 3D. Choose a layout, open a case, and turn it to inspect the disc.",
  dependencies: ["three@^0.186.0", "@types/three@^0.186.0"],
  registryDependencies: [],
  files: [
    { path: "src/registry/cd-collection/CdCollection.tsx", target: "components/cd-collection/CdCollection.tsx", type: "registry:component" },
    { path: "src/registry/cd-collection/CdCollection.module.css", target: "components/cd-collection/CdCollection.module.css", type: "registry:file" },
    { path: "src/registry/cd-collection/README.md", target: "components/cd-collection/README.md", type: "registry:file" },
  ],
} satisfies RegistryItem;

export const dotOrb = {
  name: "dot-orb" as const,
  type: "registry:component",
  title: "Dot orb",
  description: "An interactive dot orb that reacts to your microphone or an audio file.",
  dependencies: [],
  registryDependencies: [],
  files: [
    { path: "src/registry/dot-orb/DotOrb.tsx", target: "components/dot-orb/DotOrb.tsx", type: "registry:component" },
    { path: "src/registry/dot-orb/dot-orb-engine.ts", target: "components/dot-orb/dot-orb-engine.ts", type: "registry:lib" },
    { path: "src/registry/dot-orb/dot-orb-appearance.ts", target: "components/dot-orb/dot-orb-appearance.ts", type: "registry:lib" },
    { path: "src/registry/dot-orb/audio-input-session.ts", target: "components/dot-orb/audio-input-session.ts", type: "registry:lib" },
  ],
} satisfies RegistryItem;

export const porscheGT3RS = {
  name: "porsche-gt3rs" as const,
  type: "registry:component",
  title: "Porsche GT3RS",
  description: "A configurable 992 GT3 RS with a dark studio floor, softbox reflections, paint colors and wheel finishes.",
  dependencies: ["three@^0.186.0", "@types/three@^0.186.0"],
  registryDependencies: [],
  files: [
    { path: "src/registry/porsche-gt3rs/PorscheGT3RS.tsx", target: "components/porsche-gt3rs/PorscheGT3RS.tsx", type: "registry:component" },
    { path: "src/registry/porsche-gt3rs/model-scene.ts", target: "components/porsche-gt3rs/model-scene.ts", type: "registry:lib" },
    { path: "src/registry/porsche-gt3rs/asset.ts", target: "components/porsche-gt3rs/asset.ts", type: "registry:lib" },
    { path: "src/registry/porsche-gt3rs/porsche-gt3rs.css", target: "components/porsche-gt3rs/porsche-gt3rs.css", type: "registry:file" },
    { path: "src/registry/porsche-gt3rs/README.md", target: "components/porsche-gt3rs/README.md", type: "registry:file" },
  ],
} satisfies RegistryItem;

export const bmwM5Competition = {
  name: "bmw-m5-competition" as const,
  type: "registry:component",
  title: "BMW M5 Competition",
  description: "Two right-hand-drive G90 M5 sedans in Isle of Man Green and matte Black Sapphire. Configure the car, open the doors or take the driver’s seat.",
  dependencies: ["three@^0.186.0", "@types/three@^0.186.0"],
  registryDependencies: [],
  files: [
    ...["BMWM5Competition.tsx", "studio.ts", "studio-lights.json", "vehicle.ts", "audio.ts", "models/green.ts", "models/black.ts", "m5.css", "README.md"].map(file => ({
      path: `src/registry/bmw-m5-competition/${file}`,
      target: `components/bmw-m5-competition/${file}`,
      type: file.endsWith(".tsx") ? "registry:component" as const : file.endsWith(".ts") ? "registry:lib" as const : "registry:file" as const,
    })),
  ],
} satisfies RegistryItem;

export const nissanGTRR35 = {
  name: "nissan-gtr-r35" as const,
  type: "registry:component",
  title: "Building a Car",
  description: "A 2020 GT-R R35 NISMO mechanical build, with its underbody, VR38DETT engine, steering rack and rear multi-link suspension.",
  dependencies: ["three@^0.186.0", "@types/three@^0.186.0"],
  registryDependencies: [],
  files: [
    { path: "src/registry/nissan-gtr-r35/nismo-scene.ts", target: "components/nissan-gtr-r35/nismo-scene.ts", type: "registry:lib" },
    { path: "src/registry/nissan-gtr-r35/nismo-input.ts", target: "components/nissan-gtr-r35/nismo-input.ts", type: "registry:lib" },
  ],
} satisfies RegistryItem;

export const renderCatalogItems = [{
  component: porscheGT3RS,
  drivable: { rig: "gt3rs", src: "/artwork/porsche-gt3rs.glb" },
  addedAt: "2026-11-27",
  keywords: ["render", "3D", "Porsche", "911", "992", "GT3 RS", "car", "glTF", "orbit", "studio", "configurator", "paint", "wheels"],
  seoDescription: "Configure and orbit the Porsche GT3RS in a high-contrast studio scene. Choose paint, wheel styles and finishes, switch lighting, or inspect the model from multiple views.",
  media: componentMedia({ name: porscheGT3RS.name, height: 675, duration: 4, alt: "The olive Porsche GT3RS turning under studio lights." }),
}, {
  component: bmwM5Competition,
  drivable: { rig: "g90", src: "/artwork/proving-ground-m5-hd.glb" },
  addedAt: "2026-11-29",
  keywords: ["BMW", "M5", "G90", "Competition", "India", "right-hand drive", "3D", "studio", "car", "GLB", "driving", "configurator"],
  seoDescription: "Explore two India-market BMW M5 Competition models in green and black. Open the doors, change rims and spoilers, or drive from the right-hand cockpit.",
  media: componentMedia({ name: bmwM5Competition.name, height: 720, duration: 4, alt: "A metallic green BMW M5 Competition turning under the studio lights." }),
}, {
  component: nissanGTRR35,
  addedAt: "2026-11-29",
  keywords: ["render", "3D", "Nissan", "GT-R", "R35", "NISMO", "2020", "car", "glTF", "underbody", "axles", "GR6", "exhaust", "suspension", "steering", "wheels"],
  seoDescription: "Inspect a reconstructed 2020 Nissan GT-R R35 NISMO mechanical assembly layer by layer. Orbit the underbody, VR38DETT engine, wheels, axles, GR6 transaxle and front and rear suspension, then steer and rotate the wheels.",
  media: componentMedia({ name: nissanGTRR35.name, height: 675, duration: 5, alt: "Mechanical-only GT-R R35 assembly with the unibody, rear suspension, front steering and wheels." }),
}] satisfies CatalogItem[];

export const leafLight = {
  name: "leaf-light" as const,
  type: "registry:component",
  title: "Leaf light",
  description: "Sunlight through a moving canopy, with adjustable wind and weather.",
  dependencies: [],
  registryDependencies: [],
  files: [
    { path: "src/registry/leaf-light/LeafLight.tsx", target: "components/leaf-light/LeafLight.tsx", type: "registry:component" },
    { path: "src/registry/leaf-light/leaf-light-engine.ts", target: "components/leaf-light/leaf-light-engine.ts", type: "registry:lib" },
    { path: "src/registry/leaf-light/canopy.json", target: "components/leaf-light/canopy.json", type: "registry:file" },
    { path: "src/registry/leaf-light/leaf-light.css", target: "components/leaf-light/leaf-light.css", type: "registry:file" },
    { path: "src/registry/leaf-light/CREDITS.md", target: "components/leaf-light/CREDITS.md", type: "registry:file" },
    { path: "src/registry/leaf-light/README.md", target: "components/leaf-light/README.md", type: "registry:file" },
  ],
} satisfies RegistryItem;

export const ditheredGlowTransition = {
  name: "dithered-glow-transition" as const,
  type: "registry:component",
  title: "Dithered glow transition",
  description: "A wave of colored dots spreads from a button to reveal the next state of a card.",
  dependencies: [],
  registryDependencies: [],
  files: [
    { path: "src/registry/dithered-glow-transition/DitheredGlowTransition.tsx", target: "components/dithered-glow-transition/DitheredGlowTransition.tsx", type: "registry:component" },
    { path: "src/registry/dithered-glow-transition/artwork.ts", target: "components/dithered-glow-transition/artwork.ts", type: "registry:lib" },
    { path: "src/registry/dithered-glow-transition/transition.ts", target: "components/dithered-glow-transition/transition.ts", type: "registry:lib" },
    { path: "src/registry/dithered-glow-transition/dithered-glow-transition.css", target: "components/dithered-glow-transition/dithered-glow-transition.css", type: "registry:file" },
  ],
} satisfies RegistryItem;

export const catalogItems = [{
  component: ditheredGlowTransition,
  addedAt: "2026-12-13",
  keywords: ["dither", "glow", "transition", "card", "wave", "pixel", "button", "canvas", "React"],
  seoDescription: "Try a dithered glow transition on a boarding pass, a deployment card and a call bar. Each React example supports keyboard controls and reduced motion.",
  attribution: { name: "@_crisjav", url: "https://x.com/_crisjav", source: "https://x.com/trymarked/status/2132070570221040090" },
  media: componentMedia({ name: ditheredGlowTransition.name, alt: "Colored dots sweep across a boarding pass, deployment card and call bar.", outputHeight: 406, duration: 5.8 }),
}, ...interactionCatalogItems, refractiveCarouselCatalogItem, ...isometricBuildsCatalogItems, ditheredSliderCatalogItem, {
  component: leafLight,
  addedAt: "2026-12-12",
  keywords: ["canopy", "leaves", "sunlight", "wind", "weather", "WebGL", "React"],
  seoDescription: "A moving tree canopy for React with adjustable sunlight and wind, clear skies, overcast light, rain and golden hour. Try the preview and install with an active Modulo key.",
  attribution: { name: "Jazlynn Kurniandra", url: "https://x.com/jazlynnkurni", source: "https://x.com/jazlynnkurni/status/2131593308485148908" },
  media: componentMedia({ name: leafLight.name, alt: "Sunlight through green leaves above a dark foreground silhouette.", outputHeight: 720, duration: 5 }),
}, {
  component: sceneryFooter,
  addedAt: "2026-12-11",
  keywords: ["footer", "scenery", "landscape", "painting", "dither", "wordmark", "day", "night", "WebGL", "React"],
  seoDescription: "Eight painted landscape footers for React, with layered typography, interactive dithering, day-to-night light, pause controls, keyboard input and reduced motion.",
  attribution: { name: "Palak", url: "https://github.com/palakonweb/Rewamp-UI", source: "https://x.com/Palakonweb/status/2131306647515730258" },
  media: componentMedia({ name: sceneryFooter.name, alt: "The maynkudu wordmark behind a painted alpine meadow with a dithered sky.", outputHeight: 480, duration: 5 }),
}, {
  component: morphingReplyBar,
  addedAt: "2026-12-11",
  keywords: ["morphing", "reply", "bar", "React", "interaction", "animation"],
  seoDescription: "A compact action bar that expands into a reply field. Try the interactive preview and install with an active Modulo key.",
  attribution: { name: "Marked", url: "https://x.com/trymarked", source: "https://x.com/trymarked/status/2130983408058736750" },
  media: componentMedia({ name: morphingReplyBar.name, alt: "A compact action bar that expands into a reply field.", height: 800, duration: 5 }),
}, {
  component: pullToSearch,
  addedAt: "2026-12-11",
  keywords: ["pull", "to", "search", "React", "interaction", "animation"],
  seoDescription: "Pull down to expand a search field over a filterable catalog. Try the interactive preview and install with an active Modulo key.",
  attribution: { name: "Kavsoft", url: "https://x.com/_Kavsoft", source: "https://x.com/_Kavsoft/status/2131084914615525436" },
  media: componentMedia({ name: pullToSearch.name, alt: "Pull down to expand a search field over a filterable catalog.", height: 1200, duration: 5 }),
}, {
  component: particleReveal,
  addedAt: "2026-12-11",
  keywords: ["particle", "reveal", "React", "interaction", "animation"],
  seoDescription: "Falling particles build an image before resolving into the photograph. Try the interactive preview and install with an active Modulo key.",
  attribution: { name: "Wojciech Zielinski", url: "https://x.com/zielinskiwoj", source: "https://x.com/zielinskiwoj/status/2130687200396279934" },
  media: componentMedia({ name: particleReveal.name, alt: "Falling particles build an image before resolving into the photograph.", height: 1200, duration: 5 }),
}, {
  component: rippleTransition,
  addedAt: "2026-12-11",
  keywords: ["ripple", "transition", "React", "interaction", "animation"],
  seoDescription: "Change photos through a ripple that starts where you press. Try the interactive preview and install with an active Modulo key.",
  attribution: { name: "Kites Motion", url: "https://x.com/kitesmotion", source: "https://x.com/kitesmotion/status/2131135360050848007" },
  media: componentMedia({ name: rippleTransition.name, alt: "Change photos through a ripple that starts where you press.", height: 1200, duration: 5 }),
}, {
  component: pullThemeChanger,
  addedAt: "2026-12-11",
  keywords: ["pull", "theme", "changer", "React", "interaction", "animation"],
  seoDescription: "A spring cord cycles through Night, Dawn, Day and Dusk. Try the interactive preview and install with an active Modulo key.",
  attribution: { name: "Sean", url: "https://x.com/seanaiux", source: "https://x.com/seanaiux/status/2130683386759176557" },
  media: componentMedia({ name: pullThemeChanger.name, alt: "A spring cord cycles through Night, Dawn, Day and Dusk.", height: 1200, duration: 5 }),
}, {
  component: geminiImagePreloader,
  addedAt: "2026-12-11",
  keywords: ["image", "preloader", "loading", "RGB", "particles", "reveal", "error", "Gemini", "WebGL"],
  seoDescription: "A React image preloader with an RGB particle field, luma-based image reveal, question-mark failure state, retry and reduced motion.",
  attribution: { name: "Gemini, shared by Mark Ridder", url: "https://gemini.google.com/", source: "https://x.com/ridder_mark/status/2130965772524744716" },
  media: componentMedia({ name: geminiImagePreloader.name, alt: "RGB dots flowing across a softly feathered square.", height: 1200, duration: 5 }),
}, {
  component: dotOrb,
  addedAt: "2026-11-26",
  keywords: ["orb", "dots", "audio", "voice", "microphone", "equalizer", "visualizer", "canvas", "interactive", "hover"],
  seoDescription: "An audio-reactive dot orb for React. Use your microphone or a local audio file, pull the dots with your pointer, and send tap ripples. Includes keyboard controls and reduced motion. Install with an active Modulo key.",
  media: componentMedia({ name: dotOrb.name, alt: "A purple and white dot orb changing shape in a dark dot field.", height: 1040, duration: 5.65 }),
}, {
  component: cdCollection,
  addedAt: "2026-12-01",
  keywords: ["CD", "collection", "album", "3D", "three.js", "WebGL", "jewel case", "disc", "layout", "collection viewer"],
  seoDescription: "An interactive Three.js album collection with four layouts, hinged cases, reflective discs and controls for artwork, lighting, wear and display.",
  media: componentMedia({ name: cdCollection.name, alt: "A diagonal collection of CD cases on black.", height: 488, outputHeight: 488, duration: 6 }),
}, {
  component: stateButtons,
  addedAt: "2026-11-25",
  keywords: ["button", "state", "status", "loading", "thinking", "pending", "success", "error", "animation", "canvas", "matrix"],
  seoDescription: "A controlled React button with loading, thinking, pending, success and error states. Choose six stationary light-matrix animations, accent color, size, speed and reduced motion. Preview it and install with an active Modulo key.",
  media: componentMedia({ name: stateButtons.name, alt: "A dark button labeled Thinking with a red light matrix rippling outward.", height: 800, duration: 5 }),
}, {
  component: particleFeatureCards,
  addedAt: "2026-12-12",
  keywords: ["particle", "feature", "cards", "canvas", "pointer", "hover", "touch", "keyboard", "animation"],
  seoDescription: "Four animated React feature cards with measured symbol fields, pointer colour response, touch and keyboard support, and reduced-motion behaviour.",
  media: componentMedia({ name: particleFeatureCards.name, alt: "Four black feature cards with animated symbol fields that respond to a pointer.", height: 1480, duration: 5 }),
}, {
  component: thinkingState,
  addedAt: "2026-12-12",
  keywords: ["thinking", "loading", "status", "histogram", "cells", "history", "canvas", "React", "reduced motion"],
  seoDescription: "A React thinking state where square cells gather into a summary and rearrange into a keyboard-accessible history. Control pending, success, error, cancellation and reduced motion.",
  attribution: { name: "Aadi Chowdhury", url: "https://x.com/AadiChowdhury7", source: "https://x.com/AadiChowdhury7/status/2130505215350849861" },
  media: componentMedia({ name: thinkingState.name, alt: "Square cells gather into a Thought for 3s summary above a travel answer.", outputHeight: 720, duration: 6 }),
}, {
  component: liquidInput,
  addedAt: "2026-11-28",
  keywords: ["aftertype", "input", "typing", "cursor", "caret", "liquid", "morph", "ghost", "ribbon", "form", "text", "animation"],
  seoDescription: "Aftertype is a native React input with Fluid, Ribbon, Elastic, Ghost and Droplet typing effects. Try the live preview and install with an active Modulo key.",
  media: componentMedia({ name: liquidInput.name, alt: "Letters forming behind a fluid cursor in a dark input.", height: 800, duration: 6 }),
}, {
  component: liquidDatepicker,
  addedAt: "2026-12-10",
  keywords: ["date picker", "calendar", "date selection", "liquid", "droplet", "animation", "month grid", "React"],
  seoDescription: "A date picker with Bubble and Fluid opening and closing transitions, a month grid, year overview, keyboard controls and reduced motion. Preview it and install with an active Modulo key.",
  attribution: { name: "Divyansh", url: "https://x.com/wtfdivyansh/status/2130546634132172960", source: "https://x.com/wtfdivyansh/status/2130546634132172960" },
  media: componentMedia({ name: liquidDatepicker.name, alt: "A December 2026 calendar opening beneath its pearl date trigger.", outputWidth: 960, outputHeight: 720, duration: 10 }),
}, {
  component: inlineDownload,
  addedAt: "2026-11-24",
  keywords: ["download", "button", "progress", "percentage", "pill", "cancel", "check", "open"],
  seoDescription: "A pill download button that fills with progress, counts the percentage up, and turns into Open. Cancel by pressing again. Preview the React component and install the source with an active Modulo key.",
  media: componentMedia({ name: inlineDownload.name, alt: "A light download pill on black, part-filled with progress and counting up.", height: 800, duration: 6 }),
}, {
  component: eyeSpice,
  addedAt: "2026-11-23",
  keywords: ["eye", "eyespice", "3d", "three", "webgl", "cursor", "gaze", "eyelids", "proximity"],
  seoDescription: "A textured monochrome 3D eye for React with global cursor tracking, modeled proximity eyelids, keyboard demo controls and reduced motion. Preview EyeSpice and install with an active Modulo key.",
  media: componentMedia({ name: eyeSpice.name, alt: "A textured monochrome 3D eye with a dark iris and bright silhouette rim.", height: 1200, duration: 6 }),
}, {
  component: interactiveArt,
  addedAt: "2026-11-06",
  keywords: ["lotus", "garden", "canvas", "growth", "day", "night", "elastic"],
  seoDescription: "An interactive lotus garden for React with elastic stems, a day and night cycle, keyboard controls, and PNG exports. Preview and install the TypeScript source.",
  media: componentMedia({ name: interactiveArt.name, alt: "White and purple lotus flowers growing above a pond in daylight.", height: 816 }),
}, {
  component: rootInfection,
  addedAt: "2026-11-07",
  keywords: ["roots", "horror", "infection", "worms", "physics", "verlet", "canvas", "webgl", "cursor", "audio"],
  seoDescription: "Cursor-driven root growth for React with Verlet physics, WebGL rendering, retraction, and procedural audio. Try the demo and install the TypeScript source.",
  media: componentMedia({ name: rootInfection.name, alt: "Maroon roots branching from the cursor across a dark page." }),
}, {
  component: nilkamal,
  addedAt: "2026-11-07",
  keywords: ["blue", "lotus", "kamal", "pond", "weather", "rain", "storm", "snow", "hail", "ice", "water", "interactive", "art", "audio"],
  seoDescription: "An interactive blue lotus for React with rain, storms, snow, and ice. Try the Canvas demo, adjust the weather, and install the TypeScript source.",
  media: componentMedia({ name: nilkamal.name, alt: "A blue lotus and its reflection on a moonlit pond in the rain.", height: 816 }),
}, {
  component: diwali26,
  addedAt: "2026-11-08",
  keywords: ["diwali", "2026", "rangoli", "fireworks", "skyshot", "flowers", "paisley", "mandala", "canvas", "audio", "haptics"],
  seoDescription: "An interactive Diwali scene for React with floral rangoli, pointer wind, skyshots, festival sounds and PNG layer exports. Try the preview and install the TypeScript source.",
  media: componentMedia({ name: diwali26.name, alt: "Flowers, leafy paisleys, marigold garlands and diyas beneath skyshots in a dark Diwali sky.", height: 1072 }),
}, {
  component: texturedGlass,
  addedAt: "2026-11-08",
  keywords: ["threejs", "three", "webgl", "shader", "glass", "frosted", "textured", "refraction", "image", "upload", "light", "grid", "depth", "parallax", "focus"],
  seoDescription: "A Three.js textured glass effect for React with local image depth estimation, mouse parallax, and adjustable focus blur. Upload a photo and install the component with a mint key.",
  media: componentMedia({ name: texturedGlass.name, alt: "A photograph seen through rough glass with a fine square grid and a broad light reflection.", height: 800 }),
}, {
  component: liquidGlass,
  addedAt: "2026-11-28",
  keywords: ["glass", "liquid", "refraction", "reflection", "dispersion", "frost", "shader", "webgl", "lens", "typography", "image", "upload"],
  seoDescription: "A WebGL liquid glass lens for React. Refract, reflect, and soften rendered typography or images, with chromatic separation and subtle corner morphing. Preview four modes and install the component with an active Modulo key.",
  media: componentMedia({ name: liquidGlass.name, alt: "A liquid glass lens and tracking crosshair over a red editorial photograph.", height: 1260, outputHeight: 720, duration: 9.6 }),
}, {
  component: elasticSlider,
  addedAt: "2026-11-09",
  keywords: ["slider", "brightness", "elastic", "spring", "gesture", "keyboard", "controls"],
  seoDescription: "A React slider with bounded stepped values, horizontal and vertical input, elastic endpoint stretch, keyboard controls, and reduced motion. Preview and install the independent TypeScript component.",
  media: componentMedia({ name: elasticSlider.name, alt: "A vertical brightness slider stretching beyond its endpoint on a pale background.", height: 800 }),
}, {
  component: snapRail,
  addedAt: "2026-11-09",
  keywords: ["snap", "rail", "detents", "spring", "velocity", "drag", "gesture", "controls"],
  seoDescription: "A React snap rail with projected release targets, labeled detents, re-grab continuity, keyboard selection, and reduced motion. Preview and install the independent TypeScript component.",
  media: componentMedia({ name: snapRail.name, alt: "A rounded draggable marker settling between labeled rail positions.", height: 800 }),
}, {
  component: liquidCluster,
  addedAt: "2026-11-09",
  keywords: ["liquid", "notification", "clear", "buttons", "cluster", "merge", "separate", "geometry", "canvas", "controls"],
  seoDescription: "A React notification that separates into a card and Clear action with a liquid seam, keyboard targets, reduced motion, and an opaque fallback. Preview and install the independent TypeScript component.",
  media: componentMedia({ name: liquidCluster.name, alt: "A notification rectangle separating into a message card and Clear button.", height: 800 }),
}, {
  component: logoRefraction,
  addedAt: "2026-11-10",
  keywords: ["logo", "maynkudu", "refraction", "metallic", "iridescent", "sheen", "light", "webgl", "shader", "pointer"],
  seoDescription: "Logo refraction for React with metallic reflections on a dark field, a separate iridescent logo sweep, fixed image framing, and keyboard controls. Preview and install with a mint key.",
  media: componentMedia({ name: logoRefraction.name, alt: "The complete square maynkudu logo, with metallic light on its black field and an iridescent n in the lower right.", height: 1200 }),
}, {
  component: overlayNavigation,
  addedAt: "2026-11-12",
  keywords: ["navbar", "header", "menu", "overlay", "navigation", "gsap", "preview"],
  seoDescription: "A combined React navbar and overlay menu with animated image previews, route selection, keyboard focus containment, and reduced motion. Preview and install with a mint key.",
  media: componentMedia({ name: overlayNavigation.name, alt: "The portfolio navbar above a light navigation panel and abstract image previews.", height: 800 }),
}, {
  component: liquidAnimations,
  addedAt: "2026-11-13",
  keywords: ["liquid", "menu", "tooltip", "select", "tabs", "slider", "scrollbar", "spring", "svg", "controls"],
  seoDescription: "Liquid controls for React with menus, selects, tooltips, tabs, sliders and real scrollbars. Try interrupted spring motion and install with an active Modulo key.",
  media: componentMedia({ name: liquidAnimations.name, alt: "A liquid Account menu growing from a round avatar on a dark background.", height: 800 }),
}, {
  component: liquidTextReveal,
  addedAt: "2026-11-20",
  keywords: ["liquid", "typography", "text", "scroll", "svg", "blur", "heading"],
  seoDescription: "A reversible SVG liquid text reveal for React. Try four color presets in the full-page demo and install its source with a Modulo key.",
  media: componentMedia({ name: liquidTextReveal.name, alt: "Text on warm paper with sharp letters on the left and liquid red letters on the right.", height: 800 }),
}, {
  component: multiStepDownload,
  addedAt: "2026-11-20",
  keywords: ["download", "button", "progress", "ring", "success", "check", "microinteraction", "nitish", "khagwal"],
  seoDescription: "A React download button with a clockwise progress ring, moving down arrow and animated success check. Try the preview and install the controlled component with an active Modulo key.",
  media: componentMedia({ name: multiStepDownload.name, alt: "A raised circular download button with a clockwise black progress ring on a pale background.", height: 800, duration: 5 }),
}] satisfies CatalogItem[];

export const pageCatalogItems = [
  {
    component: pocket,
    group: "Portfolios",
    addedAt: "2026-12-14",
    keywords: ["page", "portfolio", "maynkudu", "player", "poster", "print studio", "illustration"],
    seoDescription: "Browse Mayank's design and development projects, customize an illustrated poster and play a short animated edit in Pocket.",
    media: componentMedia({ name: pocket.name, outputHeight: 450, duration: 5, alt: "The player switches from SETU to Modulo and back beside a stack of illustrated prints." }),
  },
  {
    component: xernia,
    group: "Portfolios",
    addedAt: "2026-12-14",
    keywords: ["page", "portfolio", "XERNIA", "clothing", "wedding", "lehenga", "store", "shop", "wardrobe", "checkout"],
    seoDescription: "Explore 27 pieces in XERNIA's wedding and everyday collections. Inspect the embroidery, save garments and try a demo order with sample delivery details.",
    media: componentMedia({ name: xernia.name, outputHeight: 450, duration: 5, alt: "A red lehenga beneath the XERNIA wordmark opens into a portrait and a close view of the embroidered veil." }),
  }, {
    component: episode,
    group: "Portfolios",
    addedAt: "2026-12-14",
    keywords: ["page", "portfolio", "Episode", "fashion", "lookbook", "campaign", "gallery", "clothing", "store", "customisation"],
    seoDescription: "Browse Episode's seven campaign photos and five collections. Mix looks, change the print and fit of a piece and try a demo checkout.",
    media: componentMedia({ name: episode.name, outputHeight: 450, duration: 5, alt: "Seven photographs fan out beneath the orange Episode wordmark and settle into a grid." }),
  },
  { ...summitPortfolioCatalogItem, group: "Portfolios" }, {
  component: cloudcoil,
  group: "Games",
  addedAt: "2026-12-13",
  keywords: ["page", "game", "dragon", "climbing", "pixel art", "canvas", "lanterns", "keyboard", "touch"],
  seoDescription: "Play Cloudcoil, a climbing game where a cloud dragon reaches between lantern-lit ledges. Drag either end, switch to keyboard controls, and climb the valley.",
  attribution: { name: "Jung Que", url: "https://x.com/Jung_Que", source: "https://x.com/Jung_Que/status/2131811889135112443" },
  media: componentMedia({ name: cloudcoil.name, outputHeight: 480, duration: 6, alt: "A cloud dragon stretches toward a glowing lantern above a misty valley." }),
}, {
  component: pond,
  group: "Portfolios",
  addedAt: "2026-12-10",
  keywords: ["page", "portfolio", "pond", "fish", "water", "ripples", "WebGL2", "refraction", "maynkudu"],
  seoDescription: "Explore maynkudu's portfolio beneath an interactive WebGL2 pond. Stir the water, feed the fish, and browse real projects. Includes keyboard controls and reduced motion.",
  media: componentMedia({ name: pond.name, alt: "Fish swimming through rippling water over maynkudu's portfolio.", outputHeight: 548, duration: 4 }),
}, {
  component: game2048,
  group: "Games",
  addedAt: "2026-11-09",
  keywords: ["2048", "game", "puzzle", "tiles", "merge", "score", "keyboard", "swipe", "audio"],
  seoDescription: "Play a minimal 2048 game with grayscale tiles, animated merges, score meters, undo, local saves, and procedural sounds. Install the complete React page with an active Modulo key.",
  media: componentMedia({ name: game2048.name, alt: "Grayscale 2048 tiles beneath score and best meters on an almost-white background.", height: 800 }),
}, {
  component: harmonium,
  group: "Music",
  addedAt: "2026-12-07",
  keywords: ["harmonium", "instrument", "music", "MIDI", "keyboard", "sargam", "notes", "practice", "lesson", "rhythm", "timing", "metronome", "Arz Kiya Hai", "Anuv Jain", "audio"],
  seoDescription: "Play a browser harmonium by keyboard or touch, open local MIDI files, or practice a timed phrase from Arz Kiya Hai with a count-in, metronome and red wrong-note feedback.",
  media: componentMedia({ name: harmonium.name, alt: "A minimal harmonium keyboard with note labels and amber falling notes.", outputHeight: 480, duration: 5 }),
}, {
  component: spriteRacer,
  group: "Games",
  addedAt: "2026-11-21",
  keywords: ["page", "game", "racing", "drift", "delivery", "sprite", "stack", "layered", "canvas", "audio"],
  seoDescription: "Play Switchback, a layered pixel driving game with six original vehicles, five circuits, a drift yard, engine audio and an exploded-world inspector. Install the complete React page with an active Modulo key.",
  media: componentMedia({ name: spriteRacer.name, alt: "A pixel car driving on a raised road through a layered forest world.", height: 800, duration: 6 }),
}, {
  component: provingGround,
  group: "Games",
  addedAt: "2026-11-29",
  keywords: ["game", "open world", "free roam", "3D", "driving", "BMW", "Porsche", "drift", "city", "damage", "GPS", "circuit"],
  seoDescription: "Drive the BMW M5 or Porsche GT3 RS through a coastal city with distinct districts, persistent drifting, vehicle damage, GPS navigation and the original Breakwater circuit.",
  media: componentMedia({name:provingGround.name, height:720, duration:4, alt:"The matte black BMW M5 accelerating toward Breakwater’s red arch bridge."}),
}, {
  component: cubeArchive,
  group: "Portfolios",
  addedAt: "2026-11-28",
  keywords: ["page", "portfolio", "gallery", "cube", "project", "case study", "photography", "video", "archive"],
  seoDescription: "An image-led portfolio page with a cube-turn project selector, full-width case views, project details and a return to the selected work.",
  media: componentMedia({ name: cubeArchive.name, alt: "Portfolio images turning through a cube selector before opening as a wide project case.", height: 960, duration: 6 }),
}] satisfies (CatalogItem & { group: PageGroup })[];

/** Image-array portrait morphing with a diagonal tile clock. */
export const portraitWave = {
  name: "portrait-wave" as const,
  type: "registry:component",
  title: "Portrait wave",
  description: "Portraits morph through a diagonal wave of tiles. Supply your own image array.",
  dependencies: [],
  registryDependencies: [],
  files: [
    { path: "src/registry/portrait-wave/PortraitWave.tsx", target: "components/portrait-wave/PortraitWave.tsx", type: "registry:component" },
    { path: "src/registry/portrait-wave/portrait-shader.ts", target: "components/portrait-wave/portrait-shader.ts", type: "registry:lib" },
    { path: "src/registry/portrait-wave/flow-worker.ts", target: "components/portrait-wave/flow-worker.ts", type: "registry:lib" },
    { path: "src/registry/portrait-wave/portrait-wave.css", target: "components/portrait-wave/portrait-wave.css", type: "registry:file" },
    { path: "src/registry/portrait-wave/align_portrait.py", target: "components/portrait-wave/align_portrait.py", type: "registry:file" },
  ],
} satisfies RegistryItem;

export const halftone = {
  name: "halftone" as const,
  type: "registry:component",
  title: "Halftone",
  description: "Flowing light on a dot grid, with an eased liquid trail that follows your pointer.",
  dependencies: [],
  registryDependencies: [],
  files: [
    { path: "src/registry/halftone/Halftone.tsx", target: "components/halftone/Halftone.tsx", type: "registry:component" },
    { path: "src/registry/halftone/ShaderSurface.tsx", target: "components/halftone/ShaderSurface.tsx", type: "registry:component" },
    { path: "src/registry/halftone/halftone.css", target: "components/halftone/halftone.css", type: "registry:file" },
    { path: "src/registry/halftone/LICENSE", target: "components/halftone/LICENSE", type: "registry:file" },
  ],
} satisfies RegistryItem;

export const imageMosaicItem = {
  name: "image-mosaic" as const,
  type: "registry:component",
  title: "Image mosaic",
  description: "A photo becomes a periodic-table mosaic, with metallic light, refraction and a comparison slider.",
  dependencies: [],
  registryDependencies: [],
  files: [
    { path: "src/registry/image-mosaic/ImageMosaic.tsx", target: "components/image-mosaic/ImageMosaic.tsx", type: "registry:component" },
    { path: "src/registry/image-mosaic/create-image-mosaic.ts", target: "components/image-mosaic/create-image-mosaic.ts", type: "registry:lib" },
    { path: "src/registry/image-mosaic/mosaic-shader.ts", target: "components/image-mosaic/mosaic-shader.ts", type: "registry:lib" },
    { path: "src/registry/image-mosaic/element-mosaic.ts", target: "components/image-mosaic/element-mosaic.ts", type: "registry:lib" },
    { path: "src/registry/image-mosaic/elements.ts", target: "components/image-mosaic/elements.ts", type: "registry:lib" },
    { path: "src/registry/image-mosaic/idle-comparison.ts", target: "components/image-mosaic/idle-comparison.ts", type: "registry:lib" },
    { path: "src/registry/image-mosaic/optical-pointer.ts", target: "components/image-mosaic/optical-pointer.ts", type: "registry:lib" },
    { path: "src/registry/image-mosaic/image-mosaic.css", target: "components/image-mosaic/image-mosaic.css", type: "registry:file" },
    { path: "src/registry/image-mosaic/OFL.txt", target: "components/image-mosaic/OFL.txt", type: "registry:file" },
    { path: "src/registry/image-mosaic/element-sources.json", target: "components/image-mosaic/element-sources.json", type: "registry:file" },
    { path: "src/registry/image-mosaic/font-sources.json", target: "components/image-mosaic/font-sources.json", type: "registry:file" },
  ],
} satisfies RegistryItem;

/** Installable 2D thermal image shader with a blur wave, spectral palette and studio field. */
export const thermalImage = {
  name: "thermal-image" as const,
  type: "registry:component",
  title: "Thermal image",
  description: "Moving bands of thermal color follow a rotatable 3D car or an uploaded image.",
  dependencies: ["three@^0.186.0", "@types/three@^0.186.0"],
  registryDependencies: ["@modulo/porsche-gt3rs"],
  files: [
    { path: "src/registry/thermal-image/thermal-image.tsx", target: "components/thermal-image/thermal-image.tsx", type: "registry:component" },
    { path: "src/registry/thermal-image/thermal-engine.ts", target: "components/thermal-image/thermal-engine.ts", type: "registry:lib" },
    { path: "src/registry/thermal-image/thermal-model.ts", target: "components/thermal-image/thermal-model.ts", type: "registry:lib" },
    { path: "src/registry/thermal-image/thermal-shaders.ts", target: "components/thermal-image/thermal-shaders.ts", type: "registry:lib" },
    { path: "src/registry/thermal-image/thermal-image.module.css", target: "components/thermal-image/thermal-image.module.css", type: "registry:file" },
    { path: "src/registry/thermal-image/README.md", target: "components/thermal-image/README.md", type: "registry:file" },
    { path: "src/registry/thermal-image/provenance.json", target: "components/thermal-image/provenance.json", type: "registry:file" },
  ],
} satisfies RegistryItem;

export const liquidGold = {
  name: "liquid-gold" as const,
  type: "registry:component",
  title: "Liquid gold",
  description: "Flowing gold reflections on black, with copper, platinum and refraction variations.",
  dependencies: [],
  registryDependencies: [],
  files: [
    { path: "src/registry/liquid-gold/LiquidGold.tsx", target: "components/liquid-gold/LiquidGold.tsx", type: "registry:component" },
    ...["create-liquid-gold.ts", "liquid-gold-shaders.ts", "frame-source.ts", "poster.ts"].map(file => ({
      path: `src/registry/liquid-gold/${file}`, target: `components/liquid-gold/${file}`, type: "registry:lib" as const,
    })),
    ...Array.from({ length: 9 }, (_, index) => `part-${String(index).padStart(2, "0")}.ts`).map(file => ({
      path: `src/registry/liquid-gold/frames/${file}`, target: `components/liquid-gold/frames/${file}`, type: "registry:lib" as const,
    })),
    { path: "src/registry/liquid-gold/liquid-gold.css", target: "components/liquid-gold/liquid-gold.css", type: "registry:file" },
    { path: "src/registry/liquid-gold/CREDITS.md", target: "components/liquid-gold/CREDITS.md", type: "registry:file" },
  ],
} satisfies RegistryItem;

export const shaderCatalogItems = [{
  component: {
    name: "brick-noise" as const,
    type: "registry:component",
    title: "Brick noise",
    description: "A staggered grayscale grid with a repeating wave of tile brightness.",
    dependencies: [],
    registryDependencies: [],
    files: [
      { path: "src/registry/brick-noise/BrickNoise.tsx", target: "components/brick-noise/BrickNoise.tsx", type: "registry:component" },
      { path: "src/registry/brick-noise/create-brick-noise.ts", target: "components/brick-noise/create-brick-noise.ts", type: "registry:lib" },
      { path: "src/registry/brick-noise/brick-noise-data.ts", target: "components/brick-noise/brick-noise-data.ts", type: "registry:lib" },
      { path: "src/registry/brick-noise/brick-noise.css", target: "components/brick-noise/brick-noise.css", type: "registry:file" },
    ],
  } satisfies RegistryItem,
  addedAt: "2026-11-22",
  keywords: ["shader", "webgl", "brick", "noise", "grayscale", "grid", "tiles", "loop"],
  seoDescription: "A WebGL brick noise shader for React, reconstructed from a 45-frame reference. Try playback controls and install the source with an active Modulo key.",
  media: componentMedia({ name: "brick-noise", alt: "Staggered grayscale tiles separated by thin black lines.", height: 1200, duration: 4.05 }),
}, {
  component: portraitWave,
  addedAt: "2026-11-23",
  keywords: ["shader", "portrait", "faces", "morph", "wave", "tiles", "images", "webgl", "optical flow"],
  seoDescription: "A React portrait morph shader with an image-array API, local correspondence computation and a diagonal tile wave. Try your images, prepare aligned portraits and install with a Modulo key.",
  media: componentMedia({ name: "portrait-wave", alt: "Two grayscale portraits morphing through diagonally delayed rectangular tiles.", height: 900, duration: 4 }),
}, {
  component: halftone,
  addedAt: "2026-11-23",
  keywords: ["shader", "halftone", "webgl", "dots", "noise", "pointer", "hover", "trail", "palette", "background"],
  seoDescription: "A React halftone shader with flowing dot patterns, an eased pointer trail and editable colors. Try the live controls and install with an active Modulo key.",
  media: componentMedia({ name: "halftone", alt: "Copper and cream dots tracing flowing light and a soft pointer trail on a dark background.", height: 1200, duration: 3.5 }),
}, {
  component: imageMosaicItem,
  addedAt: "2026-11-26",
  keywords: ["shader", "image", "mosaic", "periodic table", "elements", "metallic", "refraction", "comparison", "upload", "pointer", "trail", "webgl"],
  seoDescription: "Turn a photo into an adaptive periodic-table mosaic in React. Upload images, compare before and after, and try metallic finishes, refraction and a fading pointer trail. Install with an active Modulo key.",
  media: componentMedia({ name: imageMosaicItem.name, alt: "A horse-sculpture photograph compared with its metallic periodic-table mosaic.", height: 1600, duration: 6 }),
}, {
  component: thermalImage,
  addedAt: "2026-11-27",
  keywords: ["shader", "effect", "thermal", "heatmap", "image", "spectrum", "blur", "wave", "grain", "webgl", "upload", "studio"],
  seoDescription: "Rotate a 3D Porsche 911 GT3 RS or upload a photo to explore four thermal shader looks in React. Install with an active Modulo key.",
  media: componentMedia({ name: thermalImage.name, alt: "A 3D GT3 RS turning beneath moving thermal bands.", height: 534, duration: 6 }),
}, {
  component: liquidGold,
  addedAt: "2026-12-07",
  keywords: ["shader", "gold", "liquid", "texture", "webgl", "loop", "copper", "platinum", "refraction"],
  seoDescription: "A source-backed liquid gold texture rendered with WebGL. Try original timing, shader variations and frame blending, then install with an active Modulo key.",
  attribution: { name: "Pinterest reference, saved by mooody", url: "https://www.pinterest.com/Arabawy_chat/", source: "https://www.pinterest.com/pin/955115033481934282/" },
  media: componentMedia({ name: liquidGold.name, alt: "Thin gold reflections flowing through black with bright amber pools.", height: 1200, duration: 5.75 }),
}, inkBleedCatalogItem] satisfies CatalogItem[];

export const brickNoise = shaderCatalogItems[0].component;
export const previewCatalogItems = [...catalogItems, ...shaderCatalogItems, ...renderCatalogItems, ...motionCatalogItems];
export const allCatalogItems = [...previewCatalogItems, ...pageCatalogItems, ...fontCatalogItems];

/** Derives a public URL slug from the display name, keeping source identifiers stable. */
export function getCatalogSlug(name: string) {
  const title = allCatalogItems.find(item => item.component.name === name)?.component.title ?? name;
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

/** Returns the standalone preview URL for a catalog source identifier. */
export function getPreviewPath(name: string) {
  const category = pageCatalogItems.some(item => item.component.name === name) ? "/play" : "/view";
  return `${category}/${getCatalogSlug(name)}`;
}

export function getCatalogPath(name: string) {
  const category = pageCatalogItems.some(item => item.component.name === name) ? "/pages"
    : shaderCatalogItems.some(item => item.component.name === name) ? "/shaders"
    : renderCatalogItems.some(item => item.component.name === name) ? "/renders"
    : motionCatalogItems.some(item => item.component.name === name) ? "/motion"
    : fontCatalogItems.some(item => item.component.name === name) ? "/fonts" : "/components";
  return `${category}/${getCatalogSlug(name)}`;
}
