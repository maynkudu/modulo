import { ComponentDetail } from "@/components/component-detail";
import { CirceDemo } from "@/components/circe-demo";
import { circe } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(circe);

export default function CircePage() {
  return <ComponentDetail item={circe} layout="self-contained" fullHref="/view/circe"
    idea={<p>The complete edit is reconstructed as separate Canvas layers. The eye, moon, liquid, chains, illustration and type move on one timeline. The preview draws the animation live.</p>}
    interaction={<><p>Pause, replay or scrub to any point. Sound on enables the original music. Playback and seeking keep the track aligned with the animation.</p><p>Reduced motion starts on a still frame. The animation and music pause when the preview is offscreen or the tab is hidden.</p></>}
  ><CirceDemo /></ComponentDetail>;
}
