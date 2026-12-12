import { ComponentDetail } from "@/components/component-detail";
import { ThinkingStateDemo } from "@/components/thinking-state-demo";
import { thinkingState } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(thinkingState);

export default function ThinkingStatePage() {
  return <ComponentDetail item={thinkingState} layout="split" fullHref="/view/thinking-state"
    idea={<p>The field keeps its lit cells as they gather into a histogram. The same label travels into the summary and rolls from Thinking to Thought for 3s while the card settles.</p>}
    interaction={<><p>Replay the reference, run the local fixture, or choose pending, success, error, and cancelled states. Retry uses the fixture. Reduce motion to show the same content without travel.</p><p>The preview is simulated and makes no model request. A real integration supplies its own request state.</p></>}>
    <ThinkingStateDemo />
  </ComponentDetail>;
}
