import { ComponentDetail } from "@/components/component-detail";
import { LeafLightDemo } from "@/components/leaf-light-demo";
import { leafLight } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(leafLight);

export default function LeafLightPage() {
  return <ComponentDetail
    item={leafLight}
    layout="split"
    fullHref="/view/leaf-light"
    idea={<p>Sunlight falls through a moving canopy. Dense leaves frame bright gaps while the silhouette in the foreground stays still.</p>}
    interaction={<><p>Adjust Light and Wind, or choose Clear, Overcast, Rain and Golden hour. Weather changes blend from the current scene.</p><p>Pause holds the canopy still. Replay restarts its movement, and Reset restores the defaults. Reduced motion keeps a still frame.</p></>}
  >
    <LeafLightDemo />
  </ComponentDetail>;
}
