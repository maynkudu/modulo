import { useEffect, useRef } from "react";
import { DitheredSlider, type DitheredSliderHandle } from "../src/registry/dithered-slider/DitheredSlider";

/** One deterministic light-to-dark-to-light interaction at the capture clock's 60 fps. */
export function DitheredSliderCapture() {
  const slider = useRef<DitheredSliderHandle>(null);
  useEffect(() => {
    function advance(event: Event) {
      if (!(event instanceof CustomEvent) || typeof event.detail !== "number") return;
      const time = event.detail % 6;
      const blend = time < .4 ? 0 : time < 2.4 ? (time - .4) / 2 : time < 3.4 ? 1 : time < 5.4 ? 1 - (time - 3.4) / 2 : 0;
      slider.current?.capture((1 - Math.cos(blend * Math.PI)) / 2, time);
    }
    window.addEventListener("modulo-media-time", advance);
    return () => window.removeEventListener("modulo-media-time", advance);
  }, []);
  return <DitheredSlider ref={slider} onReady={() => { slider.current?.capture(0, 0); document.body.dataset.ready = "true"; }} />;
}
