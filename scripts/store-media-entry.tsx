import { useEffect } from "react";
import { createRoot } from "react-dom/client";
import Episode from "../src/registry/episode/Episode";
import Xernia from "../src/registry/xernia/Xernia";

const store = new URLSearchParams(location.search).get("component");
if (store !== "episode" && store !== "xernia") throw new Error("Missing storefront capture name.");

function StoreCapture() {
  useEffect(() => {
    const opening = document.querySelector(store === "xernia" ? ".xe-wedding" : ".scene");
    if (!(opening instanceof HTMLElement)) throw new Error("Store opening not mounted.");
    const subject = opening;
    const photos = Array.from(subject.querySelectorAll("img"));
    const ready = Promise.all([document.fonts.ready, ...photos.map(image => image.decode())]);
    void ready.then(() => { document.body.dataset.ready = "true"; });

    // Leave a second for the entrance, then scrub the same scroll distance in both directions.
    function advance(event: Event) {
      if (!(event instanceof CustomEvent) || typeof event.detail !== "number") return;
      const elapsed = event.detail - 1;
      const progress = Math.max(0, Math.min(1, (Math.min(elapsed, 5 - elapsed) - 0.45) / 1.55));
      const eased = (1 - Math.cos(Math.PI * progress)) / 2;
      window.scrollTo(0, (subject.offsetHeight - innerHeight) * eased);
    }
    window.addEventListener("modulo-media-time", advance);
    return () => window.removeEventListener("modulo-media-time", advance);
  }, []);

  return store === "xernia" ? <Xernia artPath="xernia" /> : <Episode artPath="episode" />;
}

const root = document.getElementById("root");
if (!root) throw new Error("Missing store capture root.");
createRoot(root).render(<StoreCapture />);
