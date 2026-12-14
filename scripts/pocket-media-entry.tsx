import { createRoot } from "react-dom/client";
import { useEffect } from "react";
import { Player } from "../src/registry/pocket/player";
import "../src/registry/pocket/pocket.css";
import "../src/registry/pocket/player-motion.css";
import "../src/registry/pocket/studio.css";

function Capture() {
  useEffect(() => {
    const images = Array.from(document.images, image => image.decode());
    void Promise.all([document.fonts.ready, ...images]).then(() => {
      document.body.dataset.ready = "true";
    });
    let step = 0;
    function switchProject(event: Event) {
      if (!(event instanceof CustomEvent)) return;
      if (step === 0 && event.detail >= 1.7) {
        document.querySelector<HTMLButtonElement>(".key.next")?.click();
        step++;
      } else if (step === 1 && event.detail >= 4.1) {
        document.querySelector<HTMLButtonElement>(".key.previous")?.click();
        step++;
      }
    }
    window.addEventListener("modulo-media-time", switchProject);
    return () => window.removeEventListener("modulo-media-time", switchProject);
  }, []);
  return <main className="pocket start" data-ready="true" data-motion="on"><Player /></main>;
}

createRoot(document.getElementById("root")!).render(<Capture />);
