import { ComponentDetail } from "@/components/component-detail";
import { StateButtonsDemo } from "@/components/state-buttons-demo";
import { stateButtons } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(stateButtons);

export default function StateButtonsPage() {
  return <ComponentDetail
    item={stateButtons}
    layout="split"
    fullHref="/view/state-buttons"
    idea={<p>The dot matrix keeps its shape while its light pattern changes. Loading, thinking, pending, success and error share one button.</p>}
    interaction={<><p>Change state, animation, size, speed, glow or accent. Press the large button to run the short simulated operation. Press again or use Escape to cancel it.</p><p>Success draws a check through the cells, while error draws a cross. Reduced motion holds a still frame, and hidden or offscreen previews pause the canvas.</p></>}
  >
    <StateButtonsDemo />
  </ComponentDetail>;
}
