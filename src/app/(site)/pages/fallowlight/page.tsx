import { ComponentDetail } from "@/components/component-detail";
import { getPreviewPath } from "@/lib/catalog";
import { fallowlight } from "@/lib/fallowlight-catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(fallowlight);

export default function FallowlightDocumentation() {
  const preview = getPreviewPath(fallowlight.name);
  return (
    <ComponentDetail
      item={fallowlight}
      layout="embedded-page"
      fullHref={preview}
      idea={
        <>
          <p>Walk up to Ember, Snow or Pepper and the cub will follow you. Once all three are together, lead them through the moon gate to release the lanterns.</p>
          <p>Under the bridge, you can sail a paper boat to collect stars. The boat rides the same waves you see on the pond, adapted from{" "}
            <a href="https://github.com/MengTo/Skills/tree/main/agent-skills/3d/3d-ultra-realistic-water">Meng To&apos;s water simulation</a>.</p>
        </>
      }
      interaction={
        <>
          <p>Click or tap the ground to walk. Drag to look around. Whistle to reveal a trail of sparks, then tap the star to follow it.</p>
          <p>On a keyboard, walk with WASD or the arrow keys, hold Shift to run, turn with Q or E and press Space to whistle.</p>
          <p>Open the journal to choose an activity. Earn all six stamps to visit the garden by moonlight. This browser saves your stamps.</p>
        </>
      }
    >
      <iframe src={preview} title="Play Fallowlight" allow="autoplay" />
    </ComponentDetail>
  );
}
