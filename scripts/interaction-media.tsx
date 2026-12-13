import { useEffect, useRef } from "react";
import { FloatingActionDock } from "../src/registry/floating-action-dock/FloatingActionDock";
import { MotionControls } from "../src/registry/motion-controls/MotionControls";
import { FormaVisualizer } from "../src/registry/forma-visualizer/FormaVisualizer";

const shots = {
  "floating-action-dock": {
    View: FloatingActionDock,
    clicks: [[1.3, '.tab[aria-label="Discover"]'], [2.35, ".toggle"], [4.05, ".toggle"], [5.02, '.tab[aria-label="Home"]']],
  },
  "motion-controls": {
    View: MotionControls,
    clicks: [[.4, ".vertical"], [1.1, ".sideways"], [2.75, ".vertical"], [3.45, ".sideways"]],
  },
  "forma-visualizer": {
    View: FormaVisualizer,
    clicks: [[1, "[data-part=drift]"], [2.4, "[data-part=bloom]"], [3.85, "[data-part=pulse]"]],
  },
} as const;

export function InteractionCapture({ name }: { name: keyof typeof shots }) {
  const root = useRef<HTMLDivElement>(null);
  const { View, clicks } = shots[name];
  useEffect(() => {
    let index = 0;
    function advance(event: Event) {
      if (!(event instanceof CustomEvent)) return;
      while (index < clicks.length && event.detail >= clicks[index][0]) {
        const button = root.current?.querySelector<HTMLButtonElement>(clicks[index][1]);
        if (!button) throw new Error("Missing media target " + clicks[index][1]);
        button.click();
        index++;
      }
    }
    window.addEventListener("modulo-media-time", advance);
    const frame = requestAnimationFrame(async () => {
      await document.fonts.ready;
      await window.waitForCapturePaint?.();
      if (root.current) document.body.dataset.ready = "true";
    });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("modulo-media-time", advance);
    };
  }, [clicks]);
  return <div ref={root} style={{ display: "grid", alignItems: "center", height: "100%", background: "#090909" }}>
    <style>{".modulo-forma-visualizer{--forma-height:100vh}"}</style>
    <View />
  </div>;
}
