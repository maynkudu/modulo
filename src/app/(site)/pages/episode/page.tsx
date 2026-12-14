import { ComponentDetail } from "@/components/component-detail";
import { getPreviewPath } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";
import { episode } from "@/lib/store-catalog";

export const metadata = getComponentMetadata(episode);

export default function EpisodeDocumentation() {
  const preview = getPreviewPath(episode.name);
  return (
    <ComponentDetail
      item={episode}
      layout="embedded-page"
      fullHref={preview}
      idea={<p>Seven campaign photographs from <a href="https://www.todayinepisode.com/">Episode</a> double as a shop index. Open a look to find the pieces in it, or browse the five collections by name.</p>}
      interaction={<>
        <p>Drag the photos or use the arrow keys. Scroll or choose Index to see all seven. Join the scene lets you swap the top, middle and bottom of a look and shop the resulting mix.</p>
        <p>Choose a print, fit and size in Customisation. The bag keeps each combination separate. Prices are examples and checkout runs locally.</p>
      </>}
    >
      <iframe src={preview} title="Episode lookbook and clothing store" />
    </ComponentDetail>
  );
}
