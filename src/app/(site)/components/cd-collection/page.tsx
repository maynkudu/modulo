import { ComponentDetail } from "@/components/component-detail";
import { CdCollectionDemo } from "@/components/cd-collection-demo";
import { cdCollection } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(cdCollection);

export default function CdCollectionPage() {
  return <ComponentDetail
    item={cdCollection}
    layout="split"
    fullHref="/view/cd-collection"
    idea={<p>A Three.js reconstruction of a CD archive, with clear cases, printed sleeves, reflective discs, and a hinged lid.</p>}
    interaction={<><p>Switch between Skewed, Wave, Shelf, and Arc. Select a case, then click it or drag its lid to open it. Hold Shift and drag to turn the case. Enter toggles the lid. Arrow keys rotate the case and adjust its lid.</p><p>Change the finish, light, wear, case count, and background in Controls. The original project files were not linked in the reference post.</p></>}
  >
    <CdCollectionDemo />
  </ComponentDetail>;
}
