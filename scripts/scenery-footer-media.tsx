import { useEffect, useRef } from "react";
import { ValleyFooter } from "../src/registry/scenery-footer/assets/template/ValleyFooter";

/** The actual valley renderer, driven by the catalog's offline capture clock. */
export function SceneryFooterCapture() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const stage = root.current;
    if (!stage) return;
    function ready() {
      if (stage?.querySelector('.valley-footer[data-renderer="webgl"] canvas[data-entered="1"]')) {
        observer.disconnect();
        document.body.dataset.ready = "true";
      }
    }
    const observer = new MutationObserver(ready);
    observer.observe(stage, { subtree: true, attributes: true, attributeFilter: ["data-renderer", "data-entered"] });
    ready();
    function advance(event: Event) {
      if (!(event instanceof CustomEvent) || typeof event.detail !== "number") return;
      const footer = stage?.querySelector(".valley-footer");
      if (!footer) return;
      const seconds = event.detail;
      if (seconds < .4 || seconds > 4.5) { footer.dispatchEvent(new PointerEvent("pointerleave")); return; }
      const bounds = footer.getBoundingClientRect();
      footer.dispatchEvent(new PointerEvent("pointermove", {
        clientX: bounds.left + bounds.width * (.2 + .6 * (seconds - .4) / 4.1),
        clientY: bounds.top + bounds.height * .52,
        pointerType: "mouse",
      }));
    }
    window.addEventListener("modulo-media-time", advance);
    return () => { observer.disconnect(); window.removeEventListener("modulo-media-time", advance); };
  }, []);
  return <section ref={root} className="scenery-footer-media" style={{ width: "100%", height: "100%", background: "#fff" }}>
    <style>{".scenery-footer-media>.valley-footer{height:100%;min-height:0}"}</style>
    <ValleyFooter autoCycle={false} />
  </section>;
}
