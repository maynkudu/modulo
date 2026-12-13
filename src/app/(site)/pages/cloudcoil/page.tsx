import { getPreviewPath } from "@/lib/catalog";
import { CloudcoilDemo } from "@/components/cloudcoil-demo";
import { ComponentDetail } from "@/components/component-detail";
import { cloudcoil } from "@/lib/page-catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(cloudcoil);

export default function CloudcoilPage() {
  return (
    <ComponentDetail
      item={cloudcoil}
      layout="embedded-page"
      fullHref={getPreviewPath(cloudcoil.name)}
      idea={
        <p>
          Keep one end of the dragon on a ledge and stretch the other toward the next lantern. Light all nine to reach
          the summit. The climb takes its cue from{" "}
          <a href="https://x.com/Jung_Que/status/2131811889135112443" target="_blank" rel="noreferrer">
            Jung Que&apos;s gameplay clip
          </a>
          .
        </p>
      }
      interaction={
        <>
          <p>
            Drag the head or tail to a lantern, or release on a pearl to dash. For the night climb, carry each pearl to
            its lantern in one pull.
          </p>
          <p>On touchscreens, tap an end and then your target. At night, tap the pearl before the lantern.</p>
          <p>Use the arrow keys to pull, Q to switch ends, Space to grab or release, and Escape to cancel.</p>
        </>
      }
    >
      <CloudcoilDemo embedded />
    </ComponentDetail>
  );
}
