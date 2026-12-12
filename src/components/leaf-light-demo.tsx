"use client";

import { useState } from "react";
import { LeafLight } from "@/registry/leaf-light/LeafLight";
import type { LeafLightWeather } from "@/registry/leaf-light/leaf-light-engine";
import { DemoPanel, DemoRange, DemoSelect, DemoSurface, DemoToggle, type DemoMenuEntry } from "./demo-controls";
import styles from "./leaf-light-demo.module.css";

const weatherOptions = [
  { value: "clear", label: "Clear" },
  { value: "overcast", label: "Overcast" },
  { value: "rain", label: "Rain" },
  { value: "golden", label: "Golden hour" },
] satisfies { value: LeafLightWeather; label: string }[];

export function LeafLightDemo() {
  const [weather, setWeather] = useState<LeafLightWeather>("clear");
  const [light, setLight] = useState(1);
  const [wind, setWind] = useState(1);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [revision, setRevision] = useState(0);
  const replay = () => setRevision(value => value + 1);
  const reset = () => {
    setWeather("clear"); setLight(1); setWind(1);
    setPaused(false); setReducedMotion(false); replay();
  };
  const menu = [
    { kind: "action", label: "Replay", onClick: replay },
    { kind: "action", label: "Reset", onClick: reset },
    { kind: "toggle", label: "Pause", checked: paused, onCheckedChange: setPaused },
    { kind: "toggle", label: "Reduce motion", checked: reducedMotion, onCheckedChange: setReducedMotion },
  ] satisfies DemoMenuEntry[];

  return <>
    <DemoSurface className={styles.artwork} label="Leaf light preview" menu={menu}>
      <LeafLight key={revision} weather={weather} light={light} wind={wind} paused={paused} reducedMotion={reducedMotion} />
    </DemoSurface>
    <DemoPanel menu={menu} onReplay={replay} onReset={reset}>
      <DemoSelect label="Weather" value={weather} options={weatherOptions} onValueChange={setWeather} />
      <DemoRange label="Light" min={0} max={2} step={.01} value={light} onValueChange={setLight} format={value => value.toFixed(2)} />
      <DemoRange label="Wind" min={0} max={2} step={.01} value={wind} onValueChange={setWind} format={value => value.toFixed(2)} />
      <DemoToggle label="Pause" checked={paused} onCheckedChange={setPaused} />
      <DemoToggle label="Reduce motion" checked={reducedMotion} onCheckedChange={setReducedMotion} />
    </DemoPanel>
  </>;
}
