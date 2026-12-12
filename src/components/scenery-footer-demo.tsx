"use client";

import { useState } from "react";
import { ValleyFooter } from "@/registry/scenery-footer/assets/template/ValleyFooter";
import { sceneryPresets } from "@/registry/scenery-footer/assets/template/scenery-presets";
import { DemoPanel, DemoSelect, DemoSurface, type DemoMenuEntry } from "./demo-controls";
import styles from "./scenery-footer-demo.module.css";

const landscapeOptions = sceneryPresets.map(preset => ({ value: preset.id, label: preset.title }));

export function SceneryFooterDemo({ full = false, initialScene = "valley" }: { full?: boolean; initialScene?: string }) {
  const [scene, setScene] = useState(initialScene);
  const [revision, setRevision] = useState(0);
  const preset = sceneryPresets.find(preset => preset.id === scene) ?? sceneryPresets[0];

  function replay() { setRevision(value => value + 1); }
  function reset() { setScene(initialScene); replay(); }
  const menu = [
    { kind: "action", label: "Replay", onClick: replay },
    { kind: "action", label: "Reset", onClick: reset },
  ] satisfies DemoMenuEntry[];

  return <div className={styles.demo}>
    <DemoSurface className={`${styles.artwork} ${full ? styles.full : ""}`} label="Scenery footer preview" menu={menu}>
      <ValleyFooter key={`${scene}-${revision}`} {...preset} />
    </DemoSurface>
    <div className={styles.panel}>
      <DemoPanel menu={menu} onReplay={replay} onReset={reset}>
        <DemoSelect label="Landscape" value={scene} options={landscapeOptions} onValueChange={setScene} />
      </DemoPanel>
    </div>
  </div>;
}
