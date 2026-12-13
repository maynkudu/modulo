import { ComponentDetail } from "@/components/component-detail";
import { MotionControlsDemo } from "@/components/motion-controls-demo";
import { motionControls } from "@/lib/interaction-catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(motionControls);

export default function MotionControlsPage() {
  return <ComponentDetail
    item={motionControls}
    layout="self-contained"
    fullHref="/view/motion-controls"
    idea={<p>The same three shapes move from a grid into a list. The folder takes on the selected icon. Two keys show different ways to turn a plus into a minus.</p>}
    interaction={<p>Switch views, open the folder, choose a step or toggle Follow back. Hover or focus Portfolio to see its destination. Try pressing either plus again while it moves to reverse it.</p>}
  >
    <MotionControlsDemo />
  </ComponentDetail>;
}
