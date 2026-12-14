import { ComponentDetail } from "@/components/component-detail";
import { getPreviewPath } from "@/lib/catalog";
import { pocket } from "@/lib/pocket-catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(pocket);

export default function PocketDocumentation() {
  const preview = getPreviewPath(pocket.name);
  return (
    <ComponentDetail
      item={pocket}
      layout="embedded-page"
      fullHref={preview}
      idea={<p>Mayank keeps four projects in a pocket player. The stack of prints beside it opens a studio where you can change the lettering, move the illustrations and save a poster.</p>}
      interaction={<>
        <p>Swipe the display or use the arrow keys to change projects. Press the orange button to open one.</p>
        <p>Tap the eye below the prints to play a 13-second edit with fast cuts. Tap again to pause. Turn motion off to step through nine stills.</p>
      </>}
    >
      <iframe src={preview} title="Pocket portfolio" />
    </ComponentDetail>
  );
}
