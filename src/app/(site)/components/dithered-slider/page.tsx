import { ComponentDetail } from "@/components/component-detail";
import { DitheredSliderDemo } from "@/components/dithered-slider-demo";
import { ditheredSlider } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(ditheredSlider);

export default function DitheredSliderPage() {
  return <ComponentDetail
    item={ditheredSlider}
    layout="split"
    fullHref="/view/dithered-slider"
    idea={<p>A sun becomes a textured crescent as a field of square pixels turns from cream to navy. The letters, time and horizon icon morph with the same blend.</p>}
    interaction={<><p>Drag the sun or use Night to hold any point between light and dark. Click the slider or press Enter to switch modes. Arrow keys adjust by 1%, Shift with an arrow by 10%, and Home and End select the endpoints.</p><p>Replay switches to the opposite mode. Reset returns to light. Reduced motion makes transitions immediate, and hidden previews pause. Sunrise and sunset times are fixed examples.</p></>}
  >
    <DitheredSliderDemo />
  </ComponentDetail>;
}
