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
      idea={<p>Mayank keeps four projects in a handheld player. The stack of prints beside it opens a studio where you can change the lettering, move the illustrations and save a poster.</p>}
      interaction={<>
        <p>Swipe the display or use the arrow keys to change projects. Press the orange button to open one.</p>
        <p>Pick a record sleeve below the prints and press Play to hear its loop. Scroll past the eye to start a 15-second film with fast cuts and brief flashes. Tap to pause or turn motion off to step through 11 stills.</p>
        <p>On Play, open the falling figure for Free fall. On About, open the eye for Afterimage. Both films have 12 shots in eight seconds, with fast cuts, flashes and sound. Choose View stills to step through them quietly.</p>
      </>}
    >
      <iframe src={preview} title={pocket.title} />
    </ComponentDetail>
  );
}
