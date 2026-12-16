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
    idea={<p>Compare Shopify DCF scenarios on a particle chart. Each case shows the estimated value per share across a range of discount rates.</p>}
    interaction={<><p>Choose Downside, Base or Upside to compare the curves and metrics. Drag across the plot to select a range of values. The chart zooms into that range so the selected outcomes are easier to inspect.</p><p>Use the arrow keys to move a selected range. Press Home or Escape to return to the full chart. The example values are illustrative.</p></>}
  >
    <RangeBrushDemo />
  </ComponentDetail>;
}
