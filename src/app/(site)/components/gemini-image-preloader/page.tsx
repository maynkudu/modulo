import { ComponentDetail } from "@/components/component-detail";
import { GeminiImagePreloaderDemo } from "@/components/gemini-image-preloader-demo";
import { geminiImagePreloader } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(geminiImagePreloader);

export default function GeminiImagePreloaderPage() {
  return <ComponentDetail item={geminiImagePreloader} layout="split" fullHref="/view/gemini-image-preloader"
    idea={<p>RGB dots move through a soft square while an image loads. The same field reveals the decoded image or resolves into a question mark when loading fails.</p>}
    interaction={<><p>Choose Load image to reveal the photograph, or Fail image to see the error transition. Retry loads the photograph. Replay returns to the loading loop.</p><p>The preview uses actual image load and decode events. Reduced motion shows settled states, and a static fallback remains when WebGL is unavailable.</p></>}>
    <GeminiImagePreloaderDemo />
  </ComponentDetail>;
}
