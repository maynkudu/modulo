import { sceneDocuments } from "../src/registry/isometric-builds/scene-documents";

/** Samples the real watermill renderer at distinct 60 Hz idle poses. */
export function createIsometricBuildsMediaDocument(clock: string) {
  return sceneDocuments.watermill.replace("<script>", "<script>" + clock + "</script><script>")
    .replace("</html>", '<style>html,body,main{margin:0;padding:0;width:100%;height:100%;overflow:hidden}header,section,.layers,p{display:none!important}.stage{min-height:0;height:100%;display:grid;place-items:center}canvas#c{width:100%;height:100%;object-fit:contain}</style><script>window.__watermill.seek(24);window.addEventListener("modulo-media-time",event=>window.__watermill.seek(24+event.detail));document.body.dataset.ready="true";</script></html>');
}
