import { ComponentDetail } from "@/components/component-detail";
import { ComponentHeadingActions } from "@/components/component-heading-actions";
import { DitheredGlowTransitionDemo } from "@/components/dithered-glow-transition-demo";
import { ditheredGlowTransition, getPreviewPath } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(ditheredGlowTransition);

export default function DitheredGlowTransitionPage() {
  return <ComponentDetail
    item={ditheredGlowTransition}
    layout="self-contained"
    fullHref={getPreviewPath(ditheredGlowTransition.name)}
    idea={<p>The glow starts where you press. It travels up the two cards and across the call bar, leaving the result in place. Adapted from <a href="https://x.com/trymarked/status/2132070570221040090">card transitions by @_crisjav</a>.</p>}
    interaction={<>
      <p>Try checking in, deploying a release or joining a call. Each action is simulated. Press the same button again to go back, even while the wave is moving.</p>
      <p>Use Tab to reach a button and Enter or Space to activate it. Reduced motion shows the result immediately.</p>
      <ComponentHeadingActions name={ditheredGlowTransition.name} />
    </>}
  >
    <DitheredGlowTransitionDemo />
  </ComponentDetail>;
}
