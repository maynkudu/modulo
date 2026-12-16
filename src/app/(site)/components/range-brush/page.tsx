import { ComponentDetail } from "@/components/component-detail";
import { RangeBrushDemo } from "@/components/range-brush-demo";
import { rangeBrush } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(rangeBrush);

export default function RangeBrushPage() {
  return <ComponentDetail
    item={rangeBrush}
    layout="split"
    fullHref="/view/range-brush"
    idea={<p>Range Brush selects paired numeric values directly on a particle chart. Points inside the range stay bright while the rest recede.</p>}
    interaction={<><p>Drag across both axes to select a region. Use the four range handles and arrow keys to refine it, or clear the range and draw another. The selected value span, median and point count are calculated from the points inside the selection.</p><p>Change the case to compare distributions. Pointer cancellation or Escape restores the selection from before the drag. The example values are illustrative.</p></>}
  >
    <RangeBrushDemo />
  </ComponentDetail>;
}
