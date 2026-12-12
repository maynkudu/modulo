import { ComponentDetail } from "@/components/component-detail";
import { RefractiveEdgeCarouselDemo } from "@/components/refractive-edge-carousel-demo";
import { refractiveEdgeCarousel } from "@/lib/reference-modules-catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(refractiveEdgeCarousel);

export default function RefractiveEdgeCarouselPage() {
  return <ComponentDetail
    item={refractiveEdgeCarousel}
    layout="split"
    fullHref="/view/refractive-edge-carousel"
    idea={<><p>The center image stays sharp while neighboring cards bend and blur toward the edges. This adaptation of Naymur&apos;s Refractive Edge Carousel uses existing UGRFR photographs and a ChapterUp film still.</p><p>The original shader and source were unavailable. The reconstructed edge effect differs from the reference.</p></>}
    interaction={<><p>Use Previous and Next, the left and right arrow keys, or a horizontal drag. Adjust the transition and pause between images, or turn off automatic advance.</p><p>Replay returns to the red portrait. Reduced motion changes images immediately and disables automatic advance. Hidden and offscreen previews pause.</p></>}
  >
    <RefractiveEdgeCarouselDemo />
  </ComponentDetail>;
}
