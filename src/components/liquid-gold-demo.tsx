"use client";

import { useCallback, useRef, useState, useSyncExternalStore } from "react";
import { LiquidGold, type LiquidGoldController, type LiquidGoldVariation } from "@/registry/liquid-gold/LiquidGold";
import { DemoPanel, DemoRange, DemoSelect, DemoSurface, DemoToggle, type DemoMenuEntry } from "./demo-controls";
import styles from "./liquid-gold-demo.module.css";

const variations = [
  { value: "original", label: "Original" },
  { value: "copper", label: "Copper" },
  { value: "platinum", label: "Platinum" },
  { value: "refraction", label: "Refraction" },
] satisfies { value: LiquidGoldVariation; label: string }[];

function subscribeMotion(notify: () => void) {
  const query = matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}
const getMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const getServerMotion = () => false;

export function LiquidGoldDemo() {
  const [variation, setVariation] = useState<LiquidGoldVariation>("original");
  const [animate, setAnimate] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [blend, setBlend] = useState(false);
  const [generation, setGeneration] = useState(0);
  const [error, setError] = useState("");
  const controller = useRef<LiquidGoldController | null>(null);
  const reduced = useSyncExternalStore(subscribeMotion, getMotion, getServerMotion);
  const onReady = useCallback((value: LiquidGoldController | null) => {
    controller.current = value;
    if (value) setError("");
  }, []);
  function replay() {
    if (controller.current) controller.current.replay();
    else { setError(""); setGeneration(value => value + 1); }
  }
  function reset() {
    setVariation("original"); setAnimate(true); setSpeed(1); setBlend(false); replay();
  }
  const menu: DemoMenuEntry[] = [
    { kind: "action", label: "Replay", onClick: replay },
    { kind: "action", label: "Reset settings", onClick: reset },
  ];

  return <section className={styles.preview} aria-label="Liquid gold preview">
    <div className={styles.stage}>
      <DemoSurface className={styles.surface} label="Liquid gold texture" menu={menu}>
        <LiquidGold key={generation} variation={variation} animate={animate} speed={speed} blend={blend}
          onReady={onReady} onError={setError} />
      </DemoSurface>
      {error && <p role="status">{error}</p>}
      {reduced && <p role="status">Reduced motion keeps the texture still. Color controls remain available.</p>}
    </div>
    <DemoPanel menu={menu} onReplay={replay} onReset={reset}>
      <DemoSelect label="Variation" value={variation} options={variations} onValueChange={setVariation} />
      <DemoToggle label="Animate" checked={animate} onCheckedChange={setAnimate} disabled={reduced} />
      <DemoRange label="Speed" value={speed} min={0.25} max={2} step={0.05} disabled={reduced}
        format={value => `${value.toFixed(2)}×`} onValueChange={setSpeed} />
      <DemoToggle label="Blend frames" checked={blend} onCheckedChange={setBlend} />
    </DemoPanel>
  </section>;
}
