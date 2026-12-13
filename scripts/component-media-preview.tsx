import { InteractionCapture } from "./interaction-media";
import { ReferenceModuleCapture } from "./reference-modules-media";
import { ReferenceComponentsCapture } from "./reference-components-media";
import { Halftone } from "../src/registry/halftone/Halftone";
import { LiquidGold } from "../src/registry/liquid-gold/LiquidGold";
import { ImageMosaic } from "../src/registry/image-mosaic/ImageMosaic";
import { PortraitWave } from "../src/registry/portrait-wave/PortraitWave";
import { EyeSpice, type EyeSpiceController } from "../src/registry/eyespice/EyeSpice";
import { BrickNoise } from "../src/registry/brick-noise/BrickNoise";
import { useCallback, useEffect, useRef, useState, type ComponentProps } from "react";
import { createRoot } from "react-dom/client";
import { GardenCanvas } from "../src/registry/interactive-art/examples/GardenCanvas";
import { Nilkamal } from "../src/registry/nilkamal/Nilkamal";
import { Diwali26, type Diwali26Controller, type FrameState } from "../src/registry/diwali-26/Diwali26";
import { RootInfection } from "../src/registry/root-infection/RootInfection";
import { TexturedGlass } from "../src/registry/textured-glass/TexturedGlass";
import { Game2048, type Game2048Controller } from "../src/registry/2048/Game2048";
import { Harmonium, type HarmoniumController } from "../src/registry/harmonium/Harmonium";
import { demoScore } from "../src/registry/harmonium/score";
import { ElasticSlider, type ElasticSliderController } from "../src/registry/elastic-slider/ElasticSlider";
import { SnapRail, type SnapRailController } from "../src/registry/snap-rail/SnapRail";
import { LiquidCluster, type LiquidClusterController } from "../src/registry/liquid-cluster/LiquidCluster";
import { LiquidAnimationsDemo } from "../src/components/liquid-animations-demo";
import { LogoRefraction } from "../src/registry/logo-refraction/LogoRefraction";

import { OverlayNavigation } from "../src/registry/overlay-navigation/OverlayNavigation";
import { LiquidTextDemo } from "../src/components/liquid-text-demo";
import { MultiStepDownload } from "../src/registry/multi-step-download/MultiStepDownload";
import { InlineDownload } from "../src/registry/inline-download/InlineDownload";
import { StateButton, type StateButtonState } from "../src/registry/state-buttons/StateButton";
import { DitheredGlowTransition } from "../src/registry/dithered-glow-transition/DitheredGlowTransition";
import { ParticleFeatureCards } from "../src/registry/particle-feature-cards/ParticleFeatureCards";
import { ThinkingState, type ThinkingStateHandle } from "../src/registry/thinking-state/ThinkingState";
import { DotOrb } from "../src/registry/dot-orb/DotOrb";
import { useDownloadPreview } from "../src/components/use-download-preview";
import { SwitchbackPage, type SwitchbackPageProps } from "../src/registry/sprite-racer/SwitchbackPage";
import { BMWM5Competition } from "../src/registry/bmw-m5-competition/BMWM5Competition";
import { ProvingGround } from "../src/registry/proving-ground/ProvingGround";
import { PorscheGT3RS } from "../src/registry/porsche-gt3rs/PorscheGT3RS";
import { createNismoScene } from "../src/registry/nissan-gtr-r35/nismo-scene";
import { ThermalImage } from "../src/registry/thermal-image/thermal-image";
import { CubeArchivePage } from "../src/registry/cube-archive/CubeArchivePage";
import { cubeArchiveProjects } from "../src/lib/cube-archive-projects";
import { LiquidGlass } from "../src/registry/liquid-glass/liquid-glass";
import { LiquidInput } from "../src/registry/liquid-input/LiquidInput";
import { ImagePreloader } from "../src/registry/gemini-image-preloader/ImagePreloader";
import { LiquidDatepicker } from "../src/registry/liquid-datepicker/LiquidDatepicker";
import { Circe } from "../src/registry/circe/Circe";
import { CdCollection, cdAlbums, type CdLayout } from "../src/registry/cd-collection/CdCollection";
import { Cache } from "three";
import { SceneryFooterCapture } from "./scenery-footer-media";
import { LeafLightCapture } from "./leaf-light-media";
import { DitheredSliderCapture } from "./dithered-slider-media";

const cubeArchiveCaptureSources = new Map([
  ["india-main.avif", "__CUBE_ARCHIVE_INDIA_MAIN__"],
  ["india-portrait.avif", "__CUBE_ARCHIVE_INDIA_PORTRAIT__"],
  ["india-crowd.avif", "__CUBE_ARCHIVE_INDIA_CROWD__"],
  ["saigon-main.avif", "__CUBE_ARCHIVE_SAIGON_MAIN__"],
  ["saigon-street.avif", "__CUBE_ARCHIVE_SAIGON_STREET__"],
  ["saigon-darkroom.avif", "__CUBE_ARCHIVE_SAIGON_DARKROOM__"],
  ["archive-01.avif", "__CUBE_ARCHIVE_ARCHIVE_01__"],
  ["archive-02.avif", "__CUBE_ARCHIVE_ARCHIVE_02__"],
  ["kitse-poster.jpg", "__CUBE_ARCHIVE_KITSE_POSTER__"],
  ["kitse-frame-02.jpg", "__CUBE_ARCHIVE_KITSE_FRAME_02__"],
]);

function captureSource(source: string) {
  const filename = source.split("/").at(-1);
  return filename ? cubeArchiveCaptureSources.get(filename) ?? source : source;
}

const cubeArchiveCaptureProjects = cubeArchiveProjects.map(project => ({
  ...project,
  featured: project.featured.kind === "image"
    ? { ...project.featured, src: captureSource(project.featured.src) }
    : { ...project.featured, poster: captureSource(project.featured.poster) },
  images: project.images.map(image => ({ ...image, src: captureSource(image.src) })),
}));

const switchbackReady: SwitchbackPageProps["onReady"] = controller => {
  if (!controller) return;
  controller.start();
  markReady(controller);
};

function markReady(controller: unknown) {
  if (controller) document.body.dataset.ready = "true";
}

declare global {
  interface Window {
    waitForCapturePaint?: () => Promise<void>;
  }
}

function LiquidGoldCapture() {
  type Controller = Parameters<NonNullable<ComponentProps<typeof LiquidGold>["onReady"]>>[0];
  const controller = useRef<Controller>(null);
  const pending = useRef(Promise.resolve());
  const generation = useRef(0);
  const ready = useCallback((value: Controller) => {
    controller.current = value;
    const revision = ++generation.current;
    if (!value) return;
    pending.current = value.preload().then(() => value.seek(0)).then(() => {
      if (generation.current === revision) markReady(true);
    });
    void pending.current.catch(error => {
      document.body.dataset.captureError = error instanceof Error ? error.message : "Liquid gold capture failed.";
    });
  }, []);

  useEffect(() => {
    const waitForPaint = window.waitForCapturePaint;
    if (!waitForPaint) throw new Error("Liquid gold capture requires the offline paint clock.");
    // Finish the async texture seek before the recorder takes its screenshot.
    const waitForTexturePaint = async () => {
      await pending.current;
      await waitForPaint();
    };
    window.waitForCapturePaint = waitForTexturePaint;
    function advance(event: Event) {
      const seconds: unknown = event instanceof CustomEvent ? event.detail : null;
      const value = controller.current;
      if (typeof seconds !== "number" || !value) return;
      pending.current = pending.current.then(() => value.seek(seconds));
    }
    window.addEventListener("modulo-media-time", advance);
    return () => {
      generation.current += 1;
      controller.current = null;
      window.removeEventListener("modulo-media-time", advance);
      if (window.waitForCapturePaint === waitForTexturePaint) window.waitForCapturePaint = waitForPaint;
    };
  }, []);

  return <section className="liquid-gold-media" style={{ width: "100%", height: "100%", background: "#000" }}>
    <LiquidGold animate={false} className="media-scene" onReady={ready} />
  </section>;
}

function HarmoniumCapture() {
  const controller = useRef<HarmoniumController | null>(null);
  const generation = useRef(0);
  const ready = useCallback((value: HarmoniumController | null) => {
    controller.current = value;
    const revision = ++generation.current;
    if (!value) return;
    value.mode("listen");
    value.seek(0);
    value.play();
    void document.fonts.ready.then(() => {
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (generation.current === revision) markReady(true);
      }));
    });
  }, []);

  useEffect(() => {
    const held = new Set<string>();
    function advance(event: Event) {
      const seconds: unknown = event instanceof CustomEvent ? event.detail : null;
      const value = controller.current;
      if (typeof seconds !== "number" || !Number.isFinite(seconds) || !value) return;
      for (const owner of held) value.release(owner);
      held.clear();
      value.seek(seconds);
      for (const note of demoScore.notes) {
        if (note.start > seconds || note.start + note.duration <= seconds) continue;
        const owner = `capture-note:${note.id}`;
        value.press(note.midi, owner);
        held.add(owner);
      }
    }
    window.addEventListener("modulo-media-time", advance);
    return () => {
      generation.current += 1;
      window.removeEventListener("modulo-media-time", advance);
      for (const owner of held) controller.current?.release(owner);
      held.clear();
    };
  }, []);

  return <section className="harmonium-media"><Harmonium embedded silent onReady={ready} /></section>;
}

let diwaliController: Diwali26Controller | null = null;
let nextLaunch = .2;
let launchIndex = 0;
const positions = [[.5, .21], [.5, .38], [.25, .27], [.80, .32]];
function diwaliReady(controller: Diwali26Controller | null) { diwaliController = controller; markReady(controller); }
function diwaliFrame(frame: FrameState) {
  if (!diwaliController || frame.time < nextLaunch) return;
  nextLaunch = frame.time + 1.2;
  const index = launchIndex++;
  diwaliController.setPattern(index % 3 === 0 ? "diwali" : index % 3 === 1 ? "2026" : "lotus");
  const position = positions[index % positions.length];
  diwaliController.launch(position[0], position[1]);
}

const gameBoard = [2, 2, 4, 0, 4, 8, 16, 0, 8, 16, 64, 0, 16, 32, 128, 256];
let gameTimer: ReturnType<typeof setInterval> | undefined;
function gameReady(controller: Game2048Controller | null) {
  clearInterval(gameTimer);
  if (!controller) return;
  // Establish the best score before the loop, since undo retains it.
  controller.move("left");
  controller.undo();
  markReady(controller);
  let index = 0;
  gameTimer = setInterval(() => {
    if (index++ % 2 === 0) controller.move("left");
    else controller.undo();
  }, 1000);
}

let capturedControl: ElasticSliderController | SnapRailController | LiquidClusterController | null = null;
function controlReady(controller: ElasticSliderController | SnapRailController | LiquidClusterController | null) {
  capturedControl = controller;
  if (!controller) return;
  markReady(controller);
}
window.addEventListener("modulo-media-replay", () => capturedControl?.replay());
window.addEventListener("keydown", event => { if (event.key === "r") capturedControl?.replay(); });
window.addEventListener("keydown", event => {
  if (event.key !== "0" || !capturedControl) return;
  if ("select" in capturedControl) capturedControl.select("center");
  else if ("setSeparation" in capturedControl) capturedControl.setSeparation(0);
  else capturedControl.update({ label: "Brightness", value: 65, onValueChange: () => {}, orientation: "vertical" });
});
window.addEventListener("modulo-media-time", () => {
  if (document.activeElement instanceof HTMLElement && document.activeElement.closest(".inline-download,.liquid-media")) document.activeElement.blur();
});
const railDetents = [{ id: "left", label: "Left", position: 0 }, { id: "center", label: "Center", position: 50 }, { id: "right", label: "Right", position: 100 }];
const clusterItems = [
  { id: "notification", label: "Design review", content: <span style={{ display: "grid", gap: 6 }}><span style={{ fontSize: 11, color: "#777" }}>Messages</span><strong style={{ fontSize: 14 }}>Design review</strong><span style={{ fontSize: 12 }}>The updated preview is ready.</span></span> },
  { id: "clear", label: "Clear" },
];

function NavigationCapture() {
  useEffect(() => { document.body.dataset.ready = "true"; }, []);
  return <OverlayNavigation defaultOpen trailing={<span className="india-time inline-block min-w-[10ch] text-[14px] whitespace-nowrap tabular-nums mobile:text-[13px]">IND | 21:45</span>} />;
}

function LiquidAnimationsCapture() {
  useEffect(() => {
    void document.fonts.ready.then(() => markReady(true));
    let opened = false;
    let closed = false;
    function update(event: Event) {
      const seconds: unknown = event instanceof CustomEvent ? event.detail : null;
      if (typeof seconds !== "number") return;
      if (!opened && seconds >= .7) {
        document.querySelector<HTMLButtonElement>('button[aria-label="Jane Doe account"]')?.click();
        opened = true;
      } else if (!closed && seconds >= 2.7) {
        document.querySelector<HTMLButtonElement>('button[aria-label="Jane Doe account"]')?.click();
        closed = true;
      }
    }
    window.addEventListener("modulo-media-time", update);
    return () => window.removeEventListener("modulo-media-time", update);
  }, []);
  return <section className="liquid-media"><LiquidAnimationsDemo initialExample="Account" compact /></section>;
}

function EyeSpiceCapture() {
  function ready(controller: EyeSpiceController | null) {
    if (!controller) return;
    Object.defineProperty(window, "eyeSpiceCapture", { value: controller, configurable: true });
    markReady(controller);
  }
  return <section className="eyespice-media"><EyeSpice onReady={ready} /><span className="eyespice-rest" /></section>;
}

const portraitCaptureImages = ["__PORTRAIT_WAVE_A__", "__PORTRAIT_WAVE_B__"];

const cdCollectionCaptureAlbums = [
  { ...cdAlbums[0], cover: "__CD_COLLECTION_COVER_0__", disc: "__CD_COLLECTION_DISC_0__" },
  { ...cdAlbums[1], cover: "__CD_COLLECTION_COVER_1__" },
  { ...cdAlbums[2], cover: "__CD_COLLECTION_COVER_2__", disc: "__CD_COLLECTION_DISC_2__" },
  { ...cdAlbums[3], cover: "__CD_COLLECTION_COVER_3__", disc: "__CD_COLLECTION_DISC_3__" },
  { ...cdAlbums[4], cover: "__CD_COLLECTION_COVER_4__" },
  { ...cdAlbums[5], cover: "__CD_COLLECTION_COVER_5__", disc: "__CD_COLLECTION_DISC_5__" },
  { ...cdAlbums[6], cover: "__CD_COLLECTION_COVER_6__", disc: "__CD_COLLECTION_DISC_6__" },
  { ...cdAlbums[7], cover: "__CD_COLLECTION_COVER_7__" },
];

function CdCollectionCapture() {
  const [layout, setLayout] = useState<CdLayout>("skewed");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [lidAngle, setLidAngle] = useState(0);
  const [autoRotate, setAutoRotate] = useState(false);
  const lastPhase = useRef(-1);

  useEffect(() => {
    function update(event: Event) {
      const seconds: unknown = event instanceof CustomEvent ? event.detail : null;
      if (typeof seconds !== "number") return;
      const phase = Math.min(11, Math.floor(seconds * 2));
      if (phase === lastPhase.current) return;
      lastPhase.current = phase;
      const nextLayout = phase < 2 ? "skewed" : phase < 4 ? "wave" : phase < 6 ? "shelf" : "arc";
      setLayout(phase === 11 ? "skewed" : nextLayout);
      if (phase < 8 || phase === 11) {
        setSelectedId(null);
        setLidAngle(0);
        setAutoRotate(false);
      } else {
        setSelectedId("kid-a");
        setLidAngle(phase >= 9 ? 140 : 0);
        setAutoRotate(phase === 10);
      }
    }
    window.addEventListener("modulo-media-time", update);
    return () => window.removeEventListener("modulo-media-time", update);
  }, []);

  return <section className="cd-collection-media">
    <CdCollection
      className="cd-collection-media"
      albums={cdCollectionCaptureAlbums}
      caseCount={8}
      layout={layout}
      selectedAlbumId={selectedId}
      lidAngle={lidAngle}
      autoRotate={autoRotate}
      reducedMotion={false}
      onReady={() => markReady(true)}
    />
  </section>;
}

function InlineDownloadCapture() {
  useEffect(() => { document.body.dataset.ready = "true"; }, []);
  return <section className="inline-download-media">
    <InlineDownload size="lg" resetAfter={1.2} />
    <span className="inline-download-media-rest" aria-hidden="true" />
  </section>;
}

function StateButtonsCapture() {
  const [state, setState] = useState<StateButtonState>("idle");
  useEffect(() => {
    void document.fonts.ready.then(() => markReady(true));
    function update(event: Event) {
      const seconds: unknown = event instanceof CustomEvent ? event.detail : null;
      if (typeof seconds !== "number") return;
      setState(seconds < .7 || seconds >= 4.3 ? "idle" : seconds < 1.4 ? "loading" : seconds < 2.1 ? "thinking" : seconds < 2.8 ? "pending" : "success");
    }
    window.addEventListener("modulo-media-time", update);
    return () => window.removeEventListener("modulo-media-time", update);
  }, []);
  return <section className="state-buttons-media">
    <StateButton state={state} size={120} color="#ff4a3e" />
  </section>;
}

function ParticleFeatureCardsCapture() {
  useEffect(() => {
    let active = true;
    function move(scene: string, x: number, y: number) {
      const canvas = document.querySelector<HTMLCanvasElement>(`[data-card="${scene}"] canvas`);
      if (!canvas) return;
      const bounds = canvas.getBoundingClientRect();
      canvas.dispatchEvent(new PointerEvent("pointermove", {
        bubbles: true,
        pointerType: "mouse",
        clientX: bounds.left + bounds.width * x,
        clientY: bounds.top + bounds.height * y,
      }));
    }
    function leave(scene: string) {
      document.querySelector<HTMLCanvasElement>(`[data-card="${scene}"] canvas`)?.dispatchEvent(new PointerEvent("pointerleave", { bubbles: true, pointerType: "mouse" }));
    }
    function advance(event: Event) {
      const seconds: unknown = event instanceof CustomEvent ? event.detail : null;
      if (typeof seconds !== "number") return;
      if (seconds < .45) leave("inference");
      else if (seconds < 1.85) move("inference", .16 + (seconds - .45) / 1.4 * .68, .68 - (seconds - .45) / 1.4 * .34);
      else if (seconds < 2.1) leave("inference");
      else if (seconds < 3.45) move("routing", .18 + (seconds - 2.1) / 1.35 * .64, .7 - (seconds - 2.1) / 1.35 * .35);
      else leave("routing");
    }
    const observer = new MutationObserver(() => {
      const canvases = [...document.querySelectorAll<HTMLCanvasElement>(".particle-feature-cards-media canvas")];
      if (canvases.length !== 4 || !canvases.every(canvas => canvas.dataset.ready === "true")) return;
      observer.disconnect();
      void document.fonts.ready.then(() => requestAnimationFrame(() => requestAnimationFrame(() => {
        if (active) markReady(true);
      })));
    });
    observer.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["data-ready"] });
    window.addEventListener("modulo-media-time", advance);
    return () => {
      active = false;
      observer.disconnect();
      window.removeEventListener("modulo-media-time", advance);
    };
  }, []);
  return <section className="particle-feature-cards-media"><ParticleFeatureCards brand="maynkudu" /></section>;
}

function ThinkingStateCapture() {
  const component = useRef<ThinkingStateHandle>(null);
  useEffect(() => {
    function seek(event: Event) {
      const seconds: unknown = event instanceof CustomEvent ? event.detail : null;
      if (typeof seconds === "number") component.current?.seek(seconds * 1000);
    }
    window.addEventListener("modulo-media-time", seek);
    return () => window.removeEventListener("modulo-media-time", seek);
  }, []);
  return <section className="thinking-state-media">
    <ThinkingState ref={component} onReady={() => { component.current?.seek(0); markReady(true); }} />
  </section>;
}

function LiquidInputCapture() {
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    let active = true;
    let previousLength = 0;
    const text = "liquid ink";
    void document.fonts.load('52px GeistSans').then(() => {
      if (!active) return;
      input.current?.focus({ preventScroll: true });
      requestAnimationFrame(() => { if (active) markReady(true); });
    });
    function update(event: Event) {
      const seconds: unknown = event instanceof CustomEvent ? event.detail : null;
      const field = input.current;
      if (typeof seconds !== "number" || !field) return;
      const length = seconds < .5 ? 0 : seconds < 3.2
        ? Math.min(text.length, Math.floor((seconds - .5) / .18) + 1)
        : Math.max(0, text.length - Math.floor((seconds - 3.2) / .18) - 1);
      if (length === previousLength) return;
      const inputType = length > previousLength ? "insertText" : "deleteContentBackward";
      field.setRangeText(text.slice(0, length), 0, field.value.length, "end");
      field.dispatchEvent(new InputEvent("input", { bubbles: true, inputType }));
      previousLength = length;
    }
    window.addEventListener("modulo-media-time", update);
    return () => {
      active = false;
      window.removeEventListener("modulo-media-time", update);
    };
  }, []);
  return <section className="liquid-input-media">
    <LiquidInput ref={input} aria-label="Type something" placeholder="Type something" autoComplete="off" spellCheck={false} effect="fluid" viscosity={.65} />
  </section>;
}

function ImageMosaicCapture() {
  useEffect(() => {
    function checkReady() {
      if (document.querySelector('.image-mosaic-media canvas[data-ready="true"]')) { observer.disconnect(); markReady(true); }
    }
    const observer = new MutationObserver(checkReady);
    observer.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["data-ready"] });
    checkReady();
    return () => observer.disconnect();
  }, []);
  return <section className="image-mosaic-media">
    <ImageMosaic className="media-scene" src="__IMAGE_MOSAIC_IMAGE__" alt="People assembling a large horse sculpture outdoors"
      cellSize={12} detail={.6} seed={7} autoPlay={false} />
  </section>;
}

function LiquidGlassCapture() {
  useEffect(() => {
    let active = true;
    let readyTimer: number | undefined;

    function moveCapturePointer(seconds: number) {
      const canvas = document.querySelector<HTMLCanvasElement>(".liquid-glass-media canvas");
      if (!canvas) return;

      const bounds = canvas.getBoundingClientRect();
      const angle = seconds / 4 * Math.PI * 2;
      const x = bounds.left + bounds.width * (.5 + .18 * Math.sin(angle));
      const y = bounds.top + bounds.height * (.5 - .12 * Math.cos(angle));
      canvas.dispatchEvent(new PointerEvent("pointermove", {
        bubbles: true,
        pointerType: "mouse",
        clientX: x,
        clientY: y,
      }));
    }

    function followCapturePointer(event: Event) {
      const seconds: unknown = event instanceof CustomEvent ? event.detail : null;
      if (typeof seconds === "number") moveCapturePointer(seconds);
    }

    window.addEventListener("modulo-media-time", followCapturePointer);
    void Promise.all([
      document.fonts.load("700 140px GlassDisplay"),
      document.fonts.load("italic 166px GlassSerif"),
    ]).then(() => {
      if (!active) return;
      moveCapturePointer(0);
      readyTimer = window.setTimeout(() => markReady(true), 450);
    });

    return () => {
      active = false;
      if (readyTimer !== undefined) window.clearTimeout(readyTimer);
      window.removeEventListener("modulo-media-time", followCapturePointer);
    };
  }, []);

  return <section className="liquid-glass-media">
    <LiquidGlass
      className="media-scene"
      mode="chroma"
      source={{ kind: "typography", lines: ["Color", "theory"], displayFont: "GlassDisplay", serifFont: "GlassSerif" }}
      reducedMotion={false}
      cornerMorph={.35}
    />
  </section>;
}

function DitheredGlowCapture() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const buttons = root.current?.querySelectorAll("button");
    if (!buttons || buttons.length !== 3) throw new Error("The glow capture requires all three cards.");
    const presses = [.24, .54, .84, 3.02, 3.32, 3.62];
    let next = 0;
    function advance(event: Event) {
      if (!(event instanceof CustomEvent) || typeof event.detail !== "number") return;
      while (next < presses.length && event.detail >= presses[next]) {
        buttons?.[next % 3].click();
        next++;
      }
    }
    window.addEventListener("modulo-media-time", advance);
    void document.fonts.ready.then(() => markReady(true));
    return () => window.removeEventListener("modulo-media-time", advance);
  }, []);
  return <section ref={root} className="glow-transition-media"><DitheredGlowTransition /></section>;
}

const trackCaptureCars = [{id:"bmw-m5-competition",title:"BMW M5 Competition",src:"__PROVING_GROUND_MODEL__",rig:"g90" as const}];
function TrackCapture() {
  const container = useRef<HTMLDivElement>(null);
  const [materialsReady, setMaterialsReady] = useState(false);
  const assetBase = "https://modulo-capture.invalid/proving-ground-world";

  useEffect(() => {
    let active = true;
    const sources: unknown = JSON.parse("__PROVING_GROUND_TEXTURES__");
    if (!sources || typeof sources !== "object" || Array.isArray(sources)) throw new Error("Proving Ground capture textures are missing.");
    const entries = Object.entries(sources);
    if (entries.length !== 27) throw new Error("Proving Ground capture requires all 27 world texture maps.");
    const previouslyEnabled = Cache.enabled;
    const keys: string[] = [];
    // The file-based capture uses decoded local images through the unchanged game loaders.
    void Promise.all(entries.map(async ([path, source]) => {
      if (typeof source !== "string" || !source.startsWith("data:image/jpeg;base64,")) throw new Error("Invalid capture texture: " + path);
      const image = new Image();
      image.src = source;
      await image.decode();
      return { key: "image:" + assetBase + "/" + path, image };
    })).then(images => {
      if (!active) return;
      Cache.enabled = true;
      for (const { key, image } of images) { Cache.add(key, image); keys.push(key); }
      setMaterialsReady(true);
    });
    return () => {
      active = false;
      for (const key of keys) Cache.remove(key);
      Cache.enabled = previouslyEnabled;
    };
  }, []);

  useEffect(() => {
    const root = container.current;
    if (!root) return;
    const held = new Set<string>();
    let activated = false;
    let driftStarted = false;
    function key(key: string, down: boolean) {
      if (held.has(key) === down) return;
      if (down) held.add(key); else held.delete(key);
      window.dispatchEvent(new KeyboardEvent(down ? "keydown" : "keyup", { key, bubbles: true }));
    }
    function activate(event: MouseEvent) {
      if (!(event.target instanceof Element) || !event.target.closest('[data-action="resume"]')) return;
      if (!navigator.userActivation.hasBeenActive) throw new Error("Start this capture with the recorder's browser click action.");
      activated = true;
    }
    function drive(event: Event) {
      const seconds: unknown = event instanceof CustomEvent ? event.detail : null;
      if (typeof seconds !== "number" || seconds < 1.5) return;
      const game = root?.querySelector<HTMLElement>(".pg-game");
      const canvas = game?.querySelector<HTMLCanvasElement>('canvas[data-pg="game"]');
      if (!activated || !canvas || game?.dataset.mode !== "driving") throw new Error("Proving Ground capture did not start driving before its shot.");
      const audioError = game.querySelector<HTMLElement>('[data-pg="audio-message"]');
      if (audioError && !audioError.hidden) throw new Error("Proving Ground capture could not start game audio.");
      canvas.focus({ preventScroll: true });
      const elapsed = seconds - 1.5;
      key("w", elapsed < 1.8);
      key("a", elapsed >= 2.1 && elapsed < 2.35);
      if (!driftStarted && elapsed >= 2.1) {
        key(" ", true);
        key(" ", false);
        driftStarted = true;
      }
    }
    root.addEventListener("click", activate);
    window.addEventListener("modulo-media-time", drive);
    return () => {
      root.removeEventListener("click", activate);
      window.removeEventListener("modulo-media-time", drive);
      for (const pressed of held) key(pressed, false);
    };
  }, []);

  return <div ref={container} className="proving-ground-media" style={{ height: "100%" }}>
    {materialsReady && <ProvingGround cars={trackCaptureCars} assetBase={assetBase} onReady={() => { void document.fonts.ready.then(() => markReady(true)); }} />}
  </div>;
}

function MediaPreview() {
  const name = new URLSearchParams(location.search).get("component");
  if (name === "motion-controls" || name === "floating-action-dock" || name === "forma-visualizer") return <InteractionCapture name={name} />;
  if (name && ["refractive-edge-carousel", "ink-bleed", "summit-portfolio"].includes(name)) return <ReferenceModuleCapture name={name} />;
  if (name === "dithered-slider") return <DitheredSliderCapture />;
  if (name === "leaf-light") return <LeafLightCapture />;
  if (name && ["morphing-reply-bar", "pull-to-search", "particle-reveal", "ripple-transition", "pull-theme-changer"].includes(name)) return <ReferenceComponentsCapture name={name} />;
  if (name === "scenery-footer") return <SceneryFooterCapture />;
  if (name === "gemini-image-preloader") return <GeminiPreloaderCapture />;
  if (name === "circe") return <Circe capture startAt={3} onReady={() => markReady(true)} />;
  if (name === "cd-collection") return <CdCollectionCapture />;
  if (name === "proving-ground") return <TrackCapture />;
  if (name === "bmw-m5-competition") return <BMWCapture />;
  if (name === "porsche-gt3rs") return <PorscheCapture />;
  if (name === "nissan-gtr-r35") return <NismoCapture />;
  if (name === "thermal-image") return <ThermalImageCapture />;
  if (name === "cube-archive") return <CubeArchiveCapture />;
  if (name === "dot-orb") return <DotOrbCapture />;
  if (name === "image-mosaic") return <ImageMosaicCapture />;
  if (name === "dithered-glow-transition") return <DitheredGlowCapture />;
  if (name === "liquid-glass") return <LiquidGlassCapture />;
  if (name === "liquid-gold") return <LiquidGoldCapture />;
  if (name === "harmonium") return <HarmoniumCapture />;
  if (name === "liquid-input") return <LiquidInputCapture />;
  if (name === "liquid-datepicker") return <LiquidDatepickerCapture />;
  if (name === "halftone") return <section className="halftone-media">
    <Halftone className="media-scene" onReady={markReady} />
    <span className="halftone-start" aria-hidden="true" /><span className="halftone-end" aria-hidden="true" />
  </section>;
  if (name === "portrait-wave") return <PortraitWave className="media-scene" images={portraitCaptureImages} onState={state => { if (state.kind === "ready") markReady(true); }} />;
  if (name === "eyespice") return <EyeSpiceCapture />;
  if (name === "brick-noise") return <BrickNoise onReady={markReady} />;
  if (name === "sprite-racer") return <SwitchbackPage initialMap="pine" initialCar="turbo" demo onReady={switchbackReady} />;
  if (name === "multi-step-download") return <DownloadCapture />;
  if (name === "inline-download") return <InlineDownloadCapture />;
  if (name === "state-buttons") return <StateButtonsCapture />;
  if (name === "particle-feature-cards") return <ParticleFeatureCardsCapture />;
  if (name === "thinking-state") return <ThinkingStateCapture />;
  if (name === "liquid-text-reveal") return <LiquidTextCapture />;
  if (name === "liquid-animations") {
    return <LiquidAnimationsCapture />;
  }
  if (name === "overlay-navigation") {
    return <NavigationCapture />;
  }
  if (name === "logo-refraction") {
    return <LogoRefraction className="media-scene" src="__LOGO_REFRACTION_IMAGE__" alt="The complete maynkudu logo" onReady={markReady} />;
  }
  if (name === "elastic-slider" || name === "snap-rail" || name === "liquid-cluster") {
    return <section className="control-media"><div className="control-media-stage">
      {name === "elastic-slider" ? <ElasticSlider label="Brightness" defaultValue={65} orientation="vertical" onReady={controlReady} /> : name === "snap-rail" ? <SnapRail ariaLabel="Placement" detents={railDetents} defaultSelectedId="center" onReady={controlReady} /> : <LiquidCluster ariaLabel="Notification actions" layout="notification" items={clusterItems} defaultSeparation={0} onReady={controlReady} />}
    </div></section>;
  }
  if (name === "2048") {
    return <Game2048 className="media-scene" seed={2048} initialBoard={gameBoard} initialScore={1832} storageKey={null} enableAudio={false} onReady={gameReady} />;
  }
  if (name === "textured-glass") {
    return <TexturedGlass className="media-scene" src="__TEXTURED_GLASS_IMAGE__" depthMap="__TEXTURED_GLASS_DEPTH__" alt="A photograph through textured glass" onDepth={state => { if (state.kind === "ready") markReady(true); }} />;
  }
  if (name === "diwali-26") {
    return <Diwali26 className="media-scene" enableAudio={false} onReady={diwaliReady} onFrame={diwaliFrame} />;
  }
  if (name === "root-infection") {
    return <RootInfection className="media-scene" enableAudio={false} onReady={markReady} />;
  }
  if (name === "nilkamal") {
    return <Nilkamal className="media-scene" weather="rain" enableAudio={false} onReady={markReady} />;
  }
  if (name === "interactive-art") {
    return <GardenCanvas className="media-scene" initialTime={34} timeScale={1} wind={1} onReady={markReady} />;
  }
  throw new Error("Select a component for media capture.");
}

function BMWCapture() {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    function advance(event: Event) {
      if (event instanceof CustomEvent && typeof event.detail === "number") setPhase(event.detail);
    }
    window.addEventListener("modulo-media-time", advance);
    return () => window.removeEventListener("modulo-media-time", advance);
  }, []);
  return <BMWM5Competition controls={false} src="__BMW_GREEN_MODEL__" shot={{ angle: -37 + 17 * Math.sin(phase * Math.PI / 2), elevation: 12 }} onReady={() => markReady(true)} />;
}

function PorscheCapture() {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    function advance(event: Event) {
      if (event instanceof CustomEvent && typeof event.detail === "number") setPhase(event.detail);
    }
    window.addEventListener("modulo-media-time", advance);
    return () => window.removeEventListener("modulo-media-time", advance);
  }, []);
  return <PorscheGT3RS src="__THERMAL_MODEL__" view={{ angle: 32 + 25 * Math.sin(phase * Math.PI / 2), elevation: 10, zoom: 1 }} onReady={() => markReady(true)} />;
}

function NismoCapture() {
  const container = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = container.current;
    if (!element) return;
    let active = true;
    const captureReady = Promise.withResolvers<void>();
    Object.defineProperty(window, "__captureReady", { value: captureReady.promise, configurable: true });
    const scene = createNismoScene(element, {
      assetUrl: "__NISMO_MODEL__",
      frameRate: 60,
      shadows: false,
      onReady: () => {
        void document.fonts.ready.then(() => {
          if (!active) return;
          markReady(true);
          captureReady.resolve();
        });
      },
      onError: captureReady.reject,
    });
    function advance(event: Event) {
      const seconds: unknown = event instanceof CustomEvent ? event.detail : null;
      if (typeof seconds !== "number") return;
      scene.setWheelsRolling(seconds >= .3 && seconds < 4.7);
      scene.setWheelSpeed(.65);
      const steering = seconds < .8 ? 0 : Math.sin((seconds - .8) * Math.PI / 1.2) * .75;
      scene.setSteering(steering);
    }
    window.addEventListener("modulo-media-time", advance);
    return () => {
      active = false;
      window.removeEventListener("modulo-media-time", advance);
      scene.dispose();
    };
  }, []);
  return <div ref={container} className="media-scene nismo-media" />;
}

function ThermalImageCapture() {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    function advance(event: Event) {
      if (event instanceof CustomEvent && typeof event.detail === "number") setPhase(event.detail);
    }
    window.addEventListener("modulo-media-time", advance);
    return () => window.removeEventListener("modulo-media-time", advance);
  }, []);
  return <section className="thermal-image-media">
    <ThermalImage
      src="__THERMAL_MODEL__"
      sourceType="model"
      modelAngle={12 + 30 * Math.sin(phase * Math.PI / 3)}
      freezeTime={phase}
      blurStrength={0.55}
      alt="A 3D GT3 RS turning beneath moving thermal bands"
      background="studio"
      imageScale={1}
      pixelRatio={1}
      onReady={() => markReady(true)}
    />
  </section>;
}

function CubeArchiveCapture() {
  useEffect(() => {
    const sources = [...new Set(cubeArchiveCaptureProjects.flatMap(project => [
      ...project.images.map(image => image.src),
      project.featured.kind === "image" ? project.featured.src : project.featured.poster,
    ]))];
    let active = true;
    void Promise.all(sources.map(source => new Promise<void>(resolve => {
      const image = new Image();
      image.onload = image.onerror = () => resolve();
      image.src = source;
      if (image.complete) resolve();
    }))).then(() => {
      if (active) document.body.dataset.ready = "true";
    });
    return () => { active = false; };
  }, []);

  return <section className="cube-archive-media"><CubeArchivePage projects={cubeArchiveCaptureProjects} /></section>;
}

/** A repeatable pointer-only teaser. Live audio is exercised separately through real input. */
function DotOrbCapture() {
  useEffect(() => {
    let rippled = false;
    function update(event: Event) {
      const seconds: unknown = event instanceof CustomEvent ? event.detail : null;
      const canvas = document.querySelector<HTMLCanvasElement>(".dot-orb-media canvas");
      if (typeof seconds !== "number" || !canvas) return;
      const box = canvas.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (seconds - .5) / 4.5));
      const x = box.left + box.width * (.25 + .5 * (1 - Math.cos(progress * Math.PI)) / 2);
      const y = box.top + box.height * (.5 + .12 * Math.sin(progress * Math.PI * 2));
      canvas.dispatchEvent(new PointerEvent("pointermove", { clientX: x, clientY: y }));
      if (!rippled && seconds >= 2) {
        canvas.dispatchEvent(new PointerEvent("pointerdown", { clientX: x, clientY: y }));
        rippled = true;
      }
      if (seconds >= 5) canvas.dispatchEvent(new PointerEvent("pointerleave"));
    }
    window.addEventListener("modulo-media-time", update);
    return () => window.removeEventListener("modulo-media-time", update);
  }, []);
  return <section className="dot-orb-media" style={{ width: "100%", height: "100%", background: "#000" }}>
    <DotOrb onReady={markReady} />
  </section>;
}

function LiquidTextCapture() {
  useEffect(() => {
    void document.fonts.ready.then(() => markReady(true));
    function update(event: Event) {
      const seconds: unknown = event instanceof CustomEvent ? event.detail : null;
      if (typeof seconds !== "number") return;
      const progress = seconds < .2 ? 0 : seconds < 1.8 ? (seconds - .2) / 1.6 : seconds < 2.1 ? 1 : seconds < 3.8 ? 1 - (seconds - 2.1) / 1.7 : 0;
      const eased = (1 - Math.cos(progress * Math.PI)) / 2;
      window.scrollTo({ top: eased * (document.documentElement.scrollHeight - innerHeight), behavior: "instant" });
      window.dispatchEvent(new Event("scroll"));
    }
    window.addEventListener("modulo-media-time", update);
    return () => window.removeEventListener("modulo-media-time", update);
  }, []);
  return <section className="liquid-text-media"><LiquidTextDemo /></section>;
}

function DownloadCapture() {
  const { state, start } = useDownloadPreview();
  useEffect(() => { void document.fonts.ready.then(() => markReady(true)); }, []);
  return <section className="download-media">
    <MultiStepDownload size={153} state={state} onActivate={() => start()} />
    <span className="download-media-rest" aria-hidden="true" />
  </section>;
}

function GeminiPreloaderCapture() {
  useEffect(() => {
    function ready() {
      if (document.querySelector('.gemini-preloader-media canvas[data-renderer="ready"]')) {
        observer.disconnect();
        markReady(true);
      }
    }
    const observer = new MutationObserver(ready);
    observer.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["data-renderer"] });
    ready();
    return () => observer.disconnect();
  }, []);
  return <section className="gemini-preloader-media" style={{ display: "grid", placeItems: "center", width: "100%", height: "100%", padding: 24, background: "#0f0f0f" }}>
    <ImagePreloader alt="Image loading" />
  </section>;
}

function LiquidDatepickerCapture() {
  const [open, setOpen] = useState(false);
  const [variant, setVariant] = useState<"bubble" | "fluid">("bubble");
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    function click(selector: string) {
      const button = document.querySelector<HTMLButtonElement>(selector);
      if (!button) throw new Error(`Datepicker capture control is missing: ${selector}`);
      button.dispatchEvent(new MouseEvent("click", { bubbles: true, detail: 1 }));
    }
    const actions = [
      { at: .35, run: () => setOpen(true) },
      { at: 1.3, run: () => click('[aria-label="Next month"]') },
      { at: 1.85, run: () => click('[aria-label^="Choose month and year"]') },
      { at: 2.4, run: () => click('[aria-label="Next year"]') },
      { at: 2.95, run: () => click('[aria-label="May 2028"]') },
      { at: 3.5, run: () => click('[data-date="2028-4-15"]') },
      { at: 3.95, run: () => setOpen(false) },
      { at: 4.7, run: () => setVariant("fluid") },
      { at: 4.9, run: () => setOpen(true) },
      { at: 5.9, run: () => click('[aria-label="Next month"]') },
      { at: 6.4, run: () => click('[aria-label^="Choose month and year"]') },
      { at: 7, run: () => click('[aria-label="Next year"]') },
      { at: 7.55, run: () => click('[aria-label="December 2029"]') },
      { at: 8.15, run: () => click('[data-date="2029-11-9"]') },
      { at: 8.8, run: () => setOpen(false) },
      { at: 9.8, run: () => { setVariant("bubble"); setRevision(value => value + 1); } },
    ];
    let nextAction = 0;
    void document.fonts.ready.then(() => markReady(true));
    function update(event: Event) {
      const seconds: unknown = event instanceof CustomEvent ? event.detail : null;
      if (typeof seconds !== "number") return;
      while (actions[nextAction] && seconds >= actions[nextAction].at) actions[nextAction++].run();
    }
    window.addEventListener("modulo-media-time", update);
    return () => window.removeEventListener("modulo-media-time", update);
  }, []);
  return <section className="datepicker-media">
    <LiquidDatepicker key={revision} className="ld-modulo" today={new Date(2026, 11, 9)} open={open} onOpenChange={setOpen} variant={variant} />
  </section>;
}

const root = document.getElementById("root");
if (!root) throw new Error("Media preview root is missing.");
createRoot(root).render(<MediaPreview />);
