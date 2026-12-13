import { ComponentDetail } from "@/components/component-detail";
import { FormaVisualizerDemo } from "@/components/forma-visualizer-demo";
import { formaVisualizer } from "@/lib/interaction-catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(formaVisualizer);

export default function FormaVisualizerPage() {
  return <ComponentDetail
    item={formaVisualizer}
    layout="self-contained"
    fullHref="/view/forma-visualizer"
    idea={<p>Fine lines twist into a ribbon on the display. Pulse, Drift and Bloom each remember their own depth setting. The animation runs without an audio input.</p>}
    interaction={<p>Press a black key to change the pattern. Drag the dial or focus it and use the arrow keys to adjust depth. Press the orange key to fill the preview, then use the exit button or Escape to return.</p>}
  >
    <FormaVisualizerDemo />
  </ComponentDetail>;
}
