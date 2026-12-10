"use client";

import { useState } from "react";
import { LiquidDatepicker } from "@/registry/liquid-datepicker/LiquidDatepicker";
import { DemoPanel, DemoSurface, DemoToggle, type DemoMenuEntry } from "./demo-controls";
import styles from "./liquid-datepicker-demo.module.css";

/** Interactive Modulo preview for the reconstructed liquid calendar. */
export function LiquidDatepickerDemo() {
  const [open, setOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [revision, setRevision] = useState(0);

  function resetDemo() {
    setOpen(false);
    setReducedMotion(false);
    setRevision(value => value + 1);
  }

  const menu = [
    { kind: "action", label: "Reset", onClick: resetDemo },
    { kind: "toggle", label: "Reduce motion", checked: reducedMotion, onCheckedChange: setReducedMotion },
  ] satisfies DemoMenuEntry[];

  return <>
    <DemoSurface className={styles.artwork} label="Liquid datepicker preview" menu={menu}>
      <LiquidDatepicker
        key={revision}
        className="ld-modulo"
        open={open}
        onOpenChange={setOpen}
        today={new Date(2026, 11, 9)}
        reducedMotion={reducedMotion}
      />
    </DemoSurface>
    <DemoPanel menu={menu} onReplay={() => setOpen(true)} onReset={resetDemo} replayDisabled={open}>
      <DemoToggle label="Reduce motion" checked={reducedMotion} onCheckedChange={setReducedMotion} />
    </DemoPanel>
  </>;
}
