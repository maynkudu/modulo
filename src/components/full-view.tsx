"use client";

import { MorphingReplyBarDemo, PullToSearchDemo, ParticleRevealDemo, RippleTransitionDemo, PullThemeChangerDemo } from "./reference-component-demos";

import { useId, useRef, type ReactNode } from "react";
import { LiquidScrollbar } from "@/registry/liquid-animations/LiquidScrollbar";
import { GardenCanvas } from "@/registry/interactive-art/examples/GardenCanvas";
import { Nilkamal } from "@/registry/nilkamal/Nilkamal";
import { Diwali26 } from "@/registry/diwali-26/Diwali26";
import { RootInfection } from "@/registry/root-infection/RootInfection";
import { TexturedGlass } from "@/registry/textured-glass/TexturedGlass";
import { ElasticSliderDemo } from "./elastic-slider-demo";
import { SnapRailDemo } from "./snap-rail-demo";
import { LiquidClusterDemo } from "./liquid-cluster-demo";
import { LiquidAnimationsDemo } from "./liquid-animations-demo";
import { LogoRefractionDemo } from "./logo-refraction-demo";
import { OverlayNavigationDemo } from "./overlay-navigation-demo";
import { LiquidTextDemo } from "./liquid-text-demo";
import { MultiStepDownloadDemo } from "./multi-step-download-demo";
import { InlineDownloadDemo } from "./inline-download-demo";
import { StateButtonsDemo } from "./state-buttons-demo";
import { DitheredSliderDemo } from "./dithered-slider-demo";
import { RefractiveEdgeCarouselDemo } from "./refractive-edge-carousel-demo";
import { InkBleedDemo } from "./ink-bleed-demo";
import { ParticleFeatureCardsDemo } from "./particle-feature-cards-demo";
import { ThinkingStateDemo } from "./thinking-state-demo";
import { EyeSpiceDemo } from "./eyespice-demo";
import { PortraitWaveDemo } from "./portrait-wave-demo";
import { LiquidGoldDemo } from "./liquid-gold-demo";
import { HalftoneDemo } from "./halftone-demo";
import { BrickNoiseDemo } from "./brick-noise-demo";
import { ImageMosaicDemo } from "./image-mosaic-demo";
import { DotOrbDemo } from "./dot-orb-demo";
import { BMWM5CompetitionDemo } from "./bmw-m5-competition-demo";
import { PorscheGT3RSDemo } from "./porsche-gt3rs-demo";
import { NissanGTRR35Demo } from "./nissan-gtr-r35-demo";
import { ThermalImageDemo } from "./thermal-image-demo";
import { LiquidGlassDemo } from "./liquid-glass-demo";
import { LiquidInputDemo } from "./liquid-input-demo";
import { LiquidDatepickerDemo } from "./liquid-datepicker-demo";
import { GeminiImagePreloaderDemo } from "./gemini-image-preloader-demo";
import { LeafLightDemo } from "./leaf-light-demo";
import dynamic from "next/dynamic";
import { CirceDemo } from "./circe-demo";
import { CdCollectionDemo } from "./cd-collection-demo";
import { previewCatalogItems as catalogItems } from "@/lib/catalog";
import styles from "./full-view.module.css";

type ComponentName = (typeof catalogItems)[number]["component"]["name"];
const SceneryFooterDemo = dynamic(() => import("./scenery-footer-demo").then(module => module.SceneryFooterDemo));
const IsometricBuildsDemo = dynamic(() => import("./isometric-builds-demo").then(module => module.IsometricBuildsDemo));
const FloatingActionDockDemo = dynamic(() => import("./floating-action-dock-demo").then(module => module.FloatingActionDockDemo));
const MotionControlsDemo = dynamic(() => import("./motion-controls-demo").then(module => module.MotionControlsDemo));
const FormaVisualizerDemo = dynamic(() => import("./forma-visualizer-demo").then(module => module.FormaVisualizerDemo));
const DitheredGlowTransitionDemo = dynamic(() => import("./dithered-glow-transition-demo").then(module => module.DitheredGlowTransitionDemo));
const views = {
  "dithered-glow-transition": () => <DitheredGlowTransitionDemo full />,
  "floating-action-dock": () => <FloatingActionDockDemo full />,
  "motion-controls": () => <MotionControlsDemo full />,
  "forma-visualizer": () => <FormaVisualizerDemo full />,
  "refractive-edge-carousel": () => <div className={styles.controls}><RefractiveEdgeCarouselDemo /></div>,
  "ink-bleed": () => <div className={styles.controls}><InkBleedDemo /></div>,
  "isometric-builds": () => <IsometricBuildsDemo />,
  "dithered-slider": () => <div className={styles.controls}><DitheredSliderDemo /></div>,
  "leaf-light": () => <div className={styles.controls}><LeafLightDemo /></div>,
  "scenery-footer": () => <SceneryFooterDemo full />,
  "morphing-reply-bar": () => <div className={`${styles.controls} ${styles.single}`}><MorphingReplyBarDemo /></div>,
  "pull-to-search": () => <div className={`${styles.controls} ${styles.single}`}><PullToSearchDemo /></div>,
  "particle-reveal": () => <div className={`${styles.controls} ${styles.single}`}><ParticleRevealDemo /></div>,
  "ripple-transition": () => <div className={`${styles.controls} ${styles.single}`}><RippleTransitionDemo /></div>,
  "pull-theme-changer": () => <div className={`${styles.controls} ${styles.single}`}><PullThemeChangerDemo /></div>,

  "gemini-image-preloader": () => <div className={styles.controls}><GeminiImagePreloaderDemo /></div>,
  "circe": () => <div className={styles.controls}><CirceDemo /></div>,
  "dot-orb": () => <div className={styles.controls}><DotOrbDemo /></div>,
  "image-mosaic": () => <div className={styles.controls}><ImageMosaicDemo /></div>,
  "liquid-gold": () => <div className={styles.controls}><LiquidGoldDemo /></div>,
  "halftone": () => <div className={styles.controls}><HalftoneDemo /></div>,
  "eyespice": () => <div className={styles.controls}><EyeSpiceDemo /></div>,
  "portrait-wave": () => <div className={styles.controls}><PortraitWaveDemo /></div>,
  "brick-noise": () => <div className={styles.controls}><BrickNoiseDemo /></div>,
  "multi-step-download": () => <div className={styles.controls}><MultiStepDownloadDemo /></div>,
  "inline-download": () => <div className={styles.controls}><InlineDownloadDemo /></div>,
  "state-buttons": () => <div className={styles.controls}><StateButtonsDemo /></div>,
  "particle-feature-cards": () => <div className={styles.controls}><ParticleFeatureCardsDemo /></div>,
  "thinking-state": () => <div className={styles.controls}><ThinkingStateDemo /></div>,
  "liquid-glass": () => <div className={styles.controls}><LiquidGlassDemo /></div>,
  "liquid-input": () => <div className={styles.controls}><LiquidInputDemo /></div>,
  "liquid-datepicker": () => <div className={styles.controls}><LiquidDatepickerDemo /></div>,
  "overlay-navigation": () => <OverlayNavigationDemo full />,
  "interactive-art": () => <GardenCanvas className={styles.scene} fallback="/artwork/lotus-garden.png" />,
  "nilkamal": () => <Nilkamal className={styles.scene} fallback="/artwork/nilkamal.png" />,
  "diwali-26": () => <Diwali26 className={styles.scene} fallback="/artwork/diwali-26.png" />,
  "root-infection": () => <RootInfection className={styles.scene} />,
  "textured-glass": () => <TexturedGlass className={styles.scene} src="/artwork/stay.jpeg" depthMap="/artwork/stay-depth.png" alt="A photograph through textured glass" />,
  "elastic-slider": () => <div className={styles.controls}><ElasticSliderDemo /></div>,
  "snap-rail": () => <div className={styles.controls}><SnapRailDemo /></div>,
  "liquid-cluster": () => <div className={styles.controls}><LiquidClusterDemo /></div>,
  "liquid-animations": () => <div className={styles.controls}><LiquidAnimationsDemo /></div>,
  "logo-refraction": () => <div className={styles.controls}><LogoRefractionDemo /></div>,
  "liquid-text-reveal": LiquidTextDemo,
  "bmw-m5-competition": () => <div className={styles.controls}><BMWM5CompetitionDemo /></div>,
  "porsche-gt3rs": () => <div className={styles.controls}><PorscheGT3RSDemo /></div>,
  "nissan-gtr-r35": () => <div className={styles.controls}><NissanGTRR35Demo /></div>,
  "cd-collection": () => <div className={styles.controls}><CdCollectionDemo /></div>,
  "thermal-image": () => <div className={styles.controls}><ThermalImageDemo /></div>,
} satisfies Record<ComponentName, () => ReactNode>;

export function FullView({ name }: { name: ComponentName }) {
  const id = useId(), viewport = useRef<HTMLElement>(null);
  const View = views[name];
  if (name === "liquid-text-reveal" || name === "floating-action-dock" || name === "motion-controls" || name === "forma-visualizer") return <View />;
  const control = name === "refractive-edge-carousel" || name === "ink-bleed" || name === "isometric-builds" || name === "dithered-slider" || name === "leaf-light" || name === "scenery-footer" || name === "gemini-image-preloader" || name === "morphing-reply-bar" || name === "pull-to-search" || name === "particle-reveal" || name === "ripple-transition" || name === "pull-theme-changer" || name === "elastic-slider" || name === "snap-rail" || name === "liquid-cluster" || name === "multi-step-download" || name === "inline-download" || name === "state-buttons" || name === "particle-feature-cards" || name === "thinking-state" || name === "liquid-glass" || name === "liquid-input" || name === "liquid-datepicker" || name === "cd-collection";
  const scrollable = control || name === "circe" || name === "dot-orb" || name === "image-mosaic" || name === "halftone" || name === "liquid-gold" || name === "portrait-wave" || name === "eyespice" || name === "brick-noise" || name === "logo-refraction" || name === "liquid-animations" || name === "thermal-image" || name === "porsche-gt3rs" || name === "bmw-m5-competition" || name === "nissan-gtr-r35";
  return <div className={styles.frame}>
    <main ref={viewport} id={id} className={`${styles.viewport} ${scrollable ? "liquid-scroll-viewport" : ""} ${control ? styles.controlViewport : ""} ${name === "logo-refraction" ? styles.logoViewport : ""} ${name === "liquid-animations" || name === "dot-orb" ? styles.liquidViewport : ""} ${name === "image-mosaic" ? styles.mosaicViewport : ""}`}><View /></main>
    {scrollable && <LiquidScrollbar viewport={viewport} controls={id} />}
  </div>;
}
