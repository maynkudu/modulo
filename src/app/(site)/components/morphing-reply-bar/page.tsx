import { ComponentDetail } from "@/components/component-detail";
import { MorphingReplyBarDemo } from "@/components/reference-component-demos";
import { morphingReplyBar } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(morphingReplyBar);

export default function Page() {
  return <ComponentDetail item={morphingReplyBar} layout="self-contained" fullHref="/view/morphing-reply-bar"
    idea={<p>The action capsule expands behind the dark Send button. Reply, emoji and like share the resting bar.</p>}
    interaction={<p>Open the reply field, type a message and press Enter or Send. Choose an emoji to insert it into your reply. Like fills the heart and releases a short burst. Escape closes the field and keeps your draft. Replies are saved only in this preview.</p>}
  ><MorphingReplyBarDemo /></ComponentDetail>;
}
