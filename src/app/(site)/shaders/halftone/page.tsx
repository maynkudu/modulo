import { ComponentDetail } from "@/components/component-detail";
import { HalftoneDemo } from "@/components/halftone-demo";
import { halftone } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(halftone);

export default function HalftonePage() {
  return <ComponentDetail
    item={halftone}
    layout="self-contained"
    fullHref="/view/halftone"
    idea={<p>A dot field blends its palette with ambient motion and an eased pointer trail. Its colors and fade direction can be adjusted independently.</p>}
    interaction={<><p>Move over the preview to light the dots and leave a trail. Turning Animate off freezes ambient motion while the pointer stays active. Replay restarts the scene; Reset restores the default settings.</p><p>Change the palette, dot geometry, trail and fade direction with the controls. Reduced motion disables ambient animation and pointer effects. A CSS dot pattern remains if WebGL 2 is unavailable.</p></>}
  >
    <HalftoneDemo />
  </ComponentDetail>;
}
