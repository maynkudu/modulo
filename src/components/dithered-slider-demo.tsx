"use client";

import { useRef, useState } from "react";
import { DitheredSlider, type DitheredSliderHandle } from "@/registry/dithered-slider/DitheredSlider";
import { DemoPanel, DemoRange, DemoSurface, DemoToggle, type DemoMenuEntry } from "./demo-controls";
import styles from "./dithered-slider-demo.module.css";

/** Modulo controls for the continuous day-to-night blend. */
export function DitheredSliderDemo() {
  const slider = useRef<DitheredSliderHandle>(null);
  const [value, setValue] = useState(0);
  const [disabled, setDisabled] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  function replay() { slider.current?.setProgress(value > .13 ? 0 : 1, true); }
  function reset() { setDisabled(false); setReducedMotion(false); slider.current?.setProgress(0); setValue(0); }
  const menu = [
    { kind: "action", label: "Replay", onClick: replay, disabled },
    { kind: "action", label: "Reset", onClick: reset },
    { kind: "toggle", label: "Reduce motion", checked: reducedMotion, onCheckedChange: setReducedMotion },
    { kind: "toggle", label: "Disabled", checked: disabled, onCheckedChange: setDisabled },
  ] satisfies DemoMenuEntry[];
  return <>
    <DemoSurface className={styles.artwork} label="Dithered slider preview" menu={menu}>
      <DitheredSlider ref={slider} onValueChange={setValue} disabled={disabled} reducedMotion={reducedMotion} />
    </DemoSurface>
    <DemoPanel menu={menu} onReplay={replay} onReset={reset} replayDisabled={disabled}>
      <DemoRange label="Night" min={0} max={1} step={.01} value={value} onValueChange={next => { slider.current?.setProgress(next); setValue(next); }} format={next => `${Math.round(next * 100)}%`} disabled={disabled} />
      <DemoToggle label="Reduce motion" checked={reducedMotion} onCheckedChange={setReducedMotion} />
      <DemoToggle label="Disabled" checked={disabled} onCheckedChange={setDisabled} />
    </DemoPanel>
  </>;
}
