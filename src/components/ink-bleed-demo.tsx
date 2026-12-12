"use client";

import { useCallback, useId, useState } from "react";
import { InkBleed, inkBleedDefaults, type InkBleedSettings } from "@/registry/ink-bleed/InkBleed";
import { DemoPanel, DemoRange, DemoSurface, type DemoMenuEntry } from "./demo-controls";
import styles from "./ink-bleed-demo.module.css";

const fields = [
  { key: "spread", label: "Spread", min: 0, max: 100, step: 1, suffix: "%" },
  { key: "absorbency", label: "Absorbency", min: 0, max: 180, step: 1, suffix: "%" },
  { key: "feathering", label: "Feathering", min: 0, max: 100, step: 1, suffix: "" },
  { key: "featherLength", label: "Feather length", min: 0, max: .5, step: .01, suffix: " mm" },
  { key: "halo", label: "Halo", min: 0, max: 160, step: 1, suffix: "%" },
  { key: "haloReach", label: "Halo reach", min: 0, max: 4, step: .1, suffix: " x" },
  { key: "slur", label: "Slur", min: 0, max: .4, step: .01, suffix: " mm" },
  { key: "relief", label: "Paper relief", min: 0, max: 60, step: 1, suffix: "%" },
] satisfies { key: keyof InkBleedSettings; label: string; min: number; max: number; step: number; suffix: string }[];

export function InkBleedDemo() {
  const id = useId();
  const [text, setText] = useState("Ink\nBleed");
  const [color, setColor] = useState("#9c1027");
  const [settings, setSettings] = useState(inkBleedDefaults);
  const [instance, setInstance] = useState(0);
  const [ready, setReady] = useState<boolean | null>(null);
  const onReady = useCallback((value: boolean) => setReady(value), []);
  function replay() { setReady(null); setInstance(value => value + 1); }
  function reset() { setText("Ink\nBleed"); setColor("#9c1027"); setSettings(inkBleedDefaults); replay(); }
  const menu = [
    { kind: "action", label: "Replay", onClick: replay },
    { kind: "action", label: "Reset settings", onClick: reset },
  ] satisfies DemoMenuEntry[];
  return <>
    <DemoSurface className={styles.artwork} label="Ink bleed preview" menu={menu}>
      <InkBleed key={instance} {...settings} text={text} color={color} onReady={onReady} />
      {ready === false && <p className={styles.status} role="status">WebGL is unavailable. Text remains visible. Use Replay to retry the ink effect.</p>}
    </DemoSurface>
    <DemoPanel menu={menu} onReplay={replay} onReset={reset}>
      <label className={styles.textField} htmlFor={id + "-text"}>Text
        <textarea id={id + "-text"} rows={2} maxLength={120} spellCheck={false} value={text}
          onChange={event => setText(event.currentTarget.value)} />
      </label>
      <label className={styles.colorField} htmlFor={id + "-color"}>Ink color
        <input id={id + "-color"} type="color" value={color} onChange={event => setColor(event.currentTarget.value)} />
      </label>
      {fields.map(field => <DemoRange key={field.key} label={field.label} value={settings[field.key]}
        min={field.min} max={field.max} step={field.step} format={value => value + field.suffix}
        onValueChange={value => setSettings(current => ({ ...current, [field.key]: value }))} />)}
    </DemoPanel>
  </>;
}
