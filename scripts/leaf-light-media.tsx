import { useEffect, useRef } from "react";
import { createLeafLight } from "../src/registry/leaf-light/leaf-light-engine";

export function LeafLightCapture() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!canvas.current) return;
    const engine = createLeafLight(canvas.current);
    engine.update({ weather: "clear", light: 1, wind: 1, paused: true, reducedMotion: false });
    function advance(event: Event) {
      if (event instanceof CustomEvent && typeof event.detail === "number") {
        engine.seek(1.5 - 1.5 * Math.cos(event.detail / 5 * Math.PI * 2));
      }
    }
    window.addEventListener("modulo-media-time", advance);
    document.body.dataset.ready = "true";
    return () => { window.removeEventListener("modulo-media-time", advance); engine.destroy(); };
  }, []);
  return <section style={{ display: "grid", placeItems: "center", width: "100%", height: "100%", background: "#eeeeea" }}>
    <canvas ref={canvas} width={512} height={658} style={{ width: "auto", height: "94%", aspectRatio: "825 / 1060", objectFit: "contain" }} />
  </section>;
}
