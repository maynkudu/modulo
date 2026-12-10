import { createPondDocument } from "../src/registry/pond/pond-document";

/** Capture the same portfolio document without an iframe so the offline clock drives its WebGL loop. */
export function createPondMediaDocument(clock: string) {
  const pointer = `addEventListener("modulo-media-time", event => {
    const seconds = event.detail;
    const angle = seconds / 4 * Math.PI * 2;
    dispatchEvent(new PointerEvent("pointermove", { clientX: innerWidth * (.5 + .2 * Math.cos(angle)), clientY: innerHeight * (.58 + .12 * Math.sin(angle)), pointerType: "mouse" }));
  });`;
  return createPondDocument()
    .replace("<head>", `<head><script>${clock}</script>`)
    .replace("</body>", `<script>${pointer}</script></body>`);
}
