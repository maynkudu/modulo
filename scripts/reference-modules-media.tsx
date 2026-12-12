import { useEffect, useRef, useState } from "react";
import { RefractiveEdgeCarousel, type RefractiveEdgeCarouselHandle } from "../src/registry/refractive-edge-carousel/RefractiveEdgeCarousel";
import { InkBleed } from "../src/registry/ink-bleed/InkBleed";
import { SummitPortfolio } from "../src/registry/summit-portfolio/SummitPortfolio";

function ready(value: boolean) {
  if (value) document.body.dataset.ready = "true";
}

function useCaptureTime() {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    function advance(event: Event) {
      if (event instanceof CustomEvent && typeof event.detail === "number") setSeconds(event.detail);
    }
    window.addEventListener("modulo-media-time", advance);
    return () => window.removeEventListener("modulo-media-time", advance);
  }, []);
  return seconds;
}

function CarouselCapture() {
  const controller = useRef<RefractiveEdgeCarouselHandle>(null);
  useEffect(() => {
    let step = 0;
    function advance(event: Event) {
      if (!(event instanceof CustomEvent) || typeof event.detail !== "number") return;
      if (step === 0 && event.detail >= .7) { controller.current?.next(); step = 1; }
      if (step === 1 && event.detail >= 2.5) { controller.current?.previous(); step = 2; }
    }
    window.addEventListener("modulo-media-time", advance);
    return () => window.removeEventListener("modulo-media-time", advance);
  }, []);
  return <RefractiveEdgeCarousel ref={controller} className="reference-capture-scene" autoPlay={false} onReady={ready} images={[
    { title: "Archive portrait", src: "__CUBE_ARCHIVE_ARCHIVE_02__", alt: "UGRFR archive portrait" },
    { title: "Archive red", src: "__CUBE_ARCHIVE_ARCHIVE_01__", alt: "UGRFR archive photograph in red" },
    { title: "India", src: "__CUBE_ARCHIVE_INDIA_PORTRAIT__", alt: "UGRFR portrait from India" },
    { title: "Kitse", src: "__CUBE_ARCHIVE_KITSE_POSTER__", alt: "ChapterUp Kitse film still" },
  ]} />;
}

function InkCapture() {
  const seconds = useCaptureTime();
  const spread = 32 + 44 * (1 - Math.cos(Math.min(1, seconds / 4.8) * Math.PI * 2)) / 2;
  return <InkBleed className="reference-capture-scene" text={"Ink\nBleed"} spread={spread} onReady={ready} />;
}

function SummitCapture() {
  const seconds = useCaptureTime();
  const introProgress = seconds < .25 ? 1 : Math.min(1, (seconds - .25) / 4.6);
  return <SummitPortfolio className="reference-capture-scene" introProgress={introProgress} onReady={ready} />;
}

export function ReferenceModuleCapture({ name }: { name: string }) {
  if (name === "refractive-edge-carousel") return <CarouselCapture />;
  if (name === "ink-bleed") return <InkCapture />;
  if (name === "summit-portfolio") return <SummitCapture />;
  throw new Error("Unknown reference module capture.");
}
