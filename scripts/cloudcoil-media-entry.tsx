import { useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { Cloudcoil } from "../src/registry/cloudcoil/Cloudcoil";

const pulls = [
  { at: 0.4, from: "head-handle", to: "next-ledge" },
  { at: 2.2, from: "tail-handle", to: "pearl" },
  { at: 4, from: "head-handle", to: "next-ledge" },
];

function center(element: Element) {
  const rect = element.getBoundingClientRect();
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
}

function CloudcoilCapture() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const game = host.current;
    if (!game) return;
    function part(name: string) {
      const element = game?.querySelector('[data-part="' + name + '"]');
      if (!element) throw new Error("Missing Cloudcoil control " + name);
      return element;
    }
    const canvas = part("scene");
    let index = 0;
    let start: ReturnType<typeof center> | undefined;
    function send(type: string, x: number, y: number) {
      canvas.dispatchEvent(new PointerEvent(type, { bubbles: true, isPrimary: true, pointerId: 1, clientX: x, clientY: y }));
    }
    function advance(event: Event) {
      const time: unknown = event instanceof CustomEvent ? event.detail : null;
      const pull = pulls[index];
      if (!pull || typeof time !== "number" || time < pull.at) return;
      if (!start) {
        start = center(part(pull.from));
        send("pointerdown", start.x, start.y);
      }
      const end = center(part(pull.to));
      const t = Math.min(1, (time - pull.at) / 0.88);
      const u = t * t * (3 - 2 * t);
      send("pointermove", start.x + (end.x - start.x) * u, start.y + (end.y - start.y) * u - 12 * Math.sin(Math.PI * t));
      if (t === 1) {
        send("pointerup", end.x, end.y);
        start = undefined;
        index++;
      }
    }
    window.addEventListener("modulo-media-time", advance);
    void document.fonts.ready.then(() => { document.body.dataset.ready = "true"; });
    return () => window.removeEventListener("modulo-media-time", advance);
  }, []);
  return <div ref={host} className="cloudcoil-media"><Cloudcoil embedded /></div>;
}

const root = document.getElementById("root");
if (!root) throw new Error("Missing Cloudcoil capture root.");
createRoot(root).render(<CloudcoilCapture />);
