import { ComponentDetail } from "@/components/component-detail";
import { FloatingActionDockDemo } from "@/components/floating-action-dock-demo";
import { floatingActionDock } from "@/lib/interaction-catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(floatingActionDock);

export default function FloatingActionDockPage() {
  return <ComponentDetail
    item={floatingActionDock}
    layout="self-contained"
    fullHref="/view/floating-action-dock"
    idea={<p>The bottom edge stays in place as the bar opens. Each icon draws in strokes, and the dots above the bar change shape with the selected tab.</p>}
    interaction={<p>Choose a tab or use the left and right arrow keys. Press the plus to explore the four creation options and Drafts. Press Escape to return. The preview does not publish anything.</p>}
  >
    <FloatingActionDockDemo />
  </ComponentDetail>;
}
