"use client";

import { useState } from "react";
import { SummitPortfolio, type SummitVariant } from "@/registry/summit-portfolio/SummitPortfolio";
import { DemoPanel, DemoSelect, DemoSurface, DemoToggle, type DemoMenuEntry } from "./demo-controls";
import styles from "./summit-portfolio-demo.module.css";

const variants = [
  { value: "summit", label: "Summit" },
  { value: "workbench", label: "Workbench" },
  { value: "night", label: "After dark" },
] satisfies { value: SummitVariant; label: string }[];

export function SummitPortfolioDemo({ full = false }: { full?: boolean }) {
  const [variant, setVariant] = useState<SummitVariant>("summit");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const replay = () => setReplayKey(value => value + 1);
  function reset() { setVariant("summit"); setReducedMotion(false); replay(); }
  const menu: DemoMenuEntry[] = [
    { kind: "action", label: "Replay ascent", onClick: replay },
    { kind: "action", label: "Reset settings", onClick: reset },
    { kind: "toggle", label: "Reduce motion", checked: reducedMotion, onCheckedChange: setReducedMotion },
  ];
  if (full) return <SummitPortfolio fullViewport />;
  return <>
    <DemoSurface className={styles.artwork} label="Summit portfolio preview" menu={menu}>
      <SummitPortfolio variant={variant} reducedMotion={reducedMotion} replayKey={replayKey} />
    </DemoSurface>
    <DemoPanel menu={menu} onReplay={replay} onReset={reset}>
      <DemoSelect label="Variant" value={variant} options={variants} onValueChange={setVariant} />
      <DemoToggle label="Reduce motion" checked={reducedMotion} onCheckedChange={setReducedMotion} />
    </DemoPanel>
  </>;
}
