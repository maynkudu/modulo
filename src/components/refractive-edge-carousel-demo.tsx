"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { RefractiveEdgeCarousel, type RefractiveEdgeCarouselHandle, type RefractiveEdgeCarouselSlide } from "@/registry/refractive-edge-carousel/RefractiveEdgeCarousel";
import { DemoPanel, DemoRange, DemoSurface, DemoToggle, type DemoMenuEntry } from "./demo-controls";
import { PreviewButton } from "./preview-controls";
import styles from "./refractive-edge-carousel-demo.module.css";

export const refractiveEdgeCarouselImages: readonly [RefractiveEdgeCarouselSlide, ...RefractiveEdgeCarouselSlide[]] = [
  { title: "UGRFR / Archive portrait", src: "/artwork/cube-archive/archive-02.avif", alt: "A portrait from UGRFR's archive." },
  { title: "UGRFR / Archive red", src: "/artwork/cube-archive/archive-01.avif", alt: "A person in red beside a green doorway." },
  { title: "UGRFR / India", src: "/artwork/cube-archive/india-portrait.avif", alt: "A portrait on a street in India." },
  { title: "ChapterUp / Kitse", src: "/artwork/cube-archive/kitse-poster.jpg", alt: "Two people at a table in a still from Kitse." },
];

function subscribeMotion(notify: () => void) {
  const query = matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}
const getMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const getServerMotion = () => false;

export function RefractiveEdgeCarouselDemo() {
  const carousel = useRef<RefractiveEdgeCarouselHandle>(null);
  const [autoPlay, setAutoPlay] = useState(true), [reducedMotion, setReducedMotion] = useState(false);
  const [transitionDuration, setTransitionDuration] = useState(720), [autoPlayInterval, setAutoPlayInterval] = useState(3800);
  const [instance, setInstance] = useState(0), [index, setIndex] = useState(1);
  const systemReduced = useSyncExternalStore(subscribeMotion, getMotion, getServerMotion);
  const reduced = reducedMotion || systemReduced;
  function replay() { setIndex(1); setInstance(value => value + 1); }
  function reset() { setAutoPlay(true); setReducedMotion(false); setTransitionDuration(720); setAutoPlayInterval(3800); replay(); }
  const menu = [
    { kind: "action", label: "Previous image", onClick: () => carousel.current?.previous() },
    { kind: "action", label: "Next image", onClick: () => carousel.current?.next() },
    { kind: "action", label: "Replay", onClick: replay },
    { kind: "action", label: "Reset settings", onClick: reset },
  ] satisfies DemoMenuEntry[];
  return <>
    <DemoSurface className={styles.artwork} label="Refractive edge carousel preview" menu={menu}>
      <RefractiveEdgeCarousel key={instance} ref={carousel} images={refractiveEdgeCarouselImages}
        autoPlay={autoPlay} autoPlayInterval={autoPlayInterval} transitionDuration={transitionDuration}
        reducedMotion={reducedMotion} onIndexChange={setIndex} className={styles.scene} />
    </DemoSurface>
    <DemoPanel menu={menu} onReplay={replay} onReset={reset}>
      <DemoToggle label="Automatic advance" checked={autoPlay && !reduced} disabled={reduced} onCheckedChange={setAutoPlay} />
      <DemoToggle label="Reduce motion" checked={reducedMotion} onCheckedChange={setReducedMotion} />
      <div className={styles.navigation}>
        <PreviewButton onClick={() => carousel.current?.previous()}>Previous</PreviewButton>
        <PreviewButton onClick={() => carousel.current?.next()}>Next</PreviewButton>
      </div>
      <output className={styles.title} aria-live={autoPlay && !reduced ? "off" : "polite"}>{refractiveEdgeCarouselImages[index].title}</output>
      <DemoRange label="Transition" value={transitionDuration} min={300} max={1500} step={60} disabled={reduced}
        format={value => (value / 1000).toFixed(2) + " s"} onValueChange={setTransitionDuration} />
      <DemoRange label="Pause" value={autoPlayInterval} min={1500} max={8000} step={100} disabled={!autoPlay || reduced}
        format={value => (value / 1000).toFixed(1) + " s"} onValueChange={setAutoPlayInterval} />
    </DemoPanel>
  </>;
}
