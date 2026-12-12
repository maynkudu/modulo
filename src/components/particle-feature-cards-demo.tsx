"use client";

import { useState, useSyncExternalStore } from "react";
import { ParticleFeatureCards } from "@/registry/particle-feature-cards/ParticleFeatureCards";
import { DemoPanel, DemoSurface, DemoToggle, type DemoMenuEntry } from "./demo-controls";
import styles from "./particle-feature-cards-demo.module.css";

function subscribeReducedMotion(notify: () => void) {
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  preference.addEventListener("change", notify);
  return () => preference.removeEventListener("change", notify);
}

function getReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function ParticleFeatureCardsDemo() {
  const [paused, setPaused] = useState(false);
  const [reducedMotionOverride, setReducedMotionOverride] = useState<boolean>();
  const [resetKey, setResetKey] = useState(0);
  const systemReducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false);
  const reducedMotion = reducedMotionOverride ?? systemReducedMotion;

  function replay() {
    setResetKey(value => value + 1);
  }

  function reset() {
    setPaused(false);
    setReducedMotionOverride(undefined);
    replay();
  }

  const menu = [
    { kind: "action", label: "Replay", onClick: replay },
    { kind: "action", label: "Reset", onClick: reset },
    { kind: "toggle", label: "Pause ambient motion", checked: paused, onCheckedChange: setPaused },
    { kind: "toggle", label: "Reduce motion", checked: reducedMotion, onCheckedChange: setReducedMotionOverride },
  ] satisfies DemoMenuEntry[];

  return <>
    <DemoSurface className={styles.artwork} label="Particle Feature Cards preview" menu={menu}>
      <ParticleFeatureCards paused={paused} reducedMotion={reducedMotionOverride} resetKey={resetKey} />
    </DemoSurface>
    <DemoPanel menu={menu} onReplay={replay} onReset={reset}>
      <DemoToggle label="Pause ambient motion" checked={paused} onCheckedChange={setPaused} />
      <DemoToggle label="Reduce motion" checked={reducedMotion} onCheckedChange={setReducedMotionOverride} />
    </DemoPanel>
  </>;
}
