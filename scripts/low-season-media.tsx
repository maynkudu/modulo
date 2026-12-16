import { useEffect, useRef } from "react";
import { LowSeasonPage, type LowSeasonAsset } from "../src/registry/low-season/LowSeasonPage";

const captureAssets: Record<LowSeasonAsset, string> = {
  "low-season-room.webp": "__LOW_SEASON_ROOM__",
  "cellar-still-refined.webp": "__LOW_SEASON_POSTER__",
  "low-season-label.png": "__LOW_SEASON_LABEL__",
  "cellar-backdrop.svg": "__LOW_SEASON_BACKDROP__",
  "cayley-interior-1k.hdr": "__LOW_SEASON_HDR__",
  "low-season-bottle.glb": "__LOW_SEASON_BOTTLE__",
  "low-season-glass.glb": "__LOW_SEASON_GLASS__",
  "cover-after-rain.svg": "__LOW_SEASON_COVER_RAIN__",
  "cover-a-little-closer.svg": "__LOW_SEASON_COVER_CLOSER__",
  "cover-long-way-home.svg": "__LOW_SEASON_COVER_HOME__",
};

export function LowSeasonMediaCapture() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const images = [...element.querySelectorAll<HTMLImageElement>("img")];
    images.forEach(image => { image.loading = "eager"; });
    void Promise.all([
      document.fonts.ready,
      ...images.map(image => image.decode().catch(() => undefined)),
    ]).then(() => { document.body.dataset.ready = "true"; });

    // At 720px the artwork sits below the cellar heading. Frame it in the recording.
    const art = element.querySelector<HTMLElement>("[data-cellar-art]");
    const cellarLink = element.querySelector<HTMLAnchorElement>(".main-nav a:nth-child(3)");
    if (art && cellarLink) {
      art.id = "capture-cellar-art";
      cellarLink.hash = art.id;
    }

    let step = 0;
    const advance = (event: Event) => {
      if (!(event instanceof CustomEvent) || typeof event.detail !== "number") return;
      const seconds: number = event.detail;
      if (step === 0 && seconds >= 1) {
        element.querySelector<HTMLAnchorElement>(".main-nav a:nth-child(2)")?.click();
        step = 1;
      } else if (step === 1 && seconds >= 2.35) {
        element.querySelector<HTMLButtonElement>(".next-record")?.click();
        step = 2;
      } else if (step === 2 && seconds >= 3.35) {
        cellarLink?.click();
        step = 3;
      } else if (step === 3 && seconds >= 4.85) {
        element.querySelector<HTMLAnchorElement>(".site-mark")?.click();
        step = 4;
      }
    };
    window.addEventListener("modulo-media-time", advance);
    return () => window.removeEventListener("modulo-media-time", advance);
  }, []);

  return <section className="low-season-media" ref={root}><LowSeasonPage assetUrls={captureAssets} /></section>;
}
