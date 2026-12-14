import { ComponentDetail } from "@/components/component-detail";
import { getPreviewPath } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";
import { xernia } from "@/lib/store-catalog";

export const metadata = getComponentMetadata(xernia);

export default function XerniaDocumentation() {
  const preview = getPreviewPath(xernia.name);
  return (
    <ComponentDetail
      item={xernia}
      layout="embedded-page"
      fullHref={preview}
      idea={<>
        <p>The Wedding Season opens with a red lehenga. Scroll to see the embroidered edge of the veil beside the full portrait. Everyday pairs shirts, knits and tailoring from the original XERNIA store.</p>
        <p>The three opening portraits come from <a href="https://unsplash.com/photos/a-woman-in-a-red-bridal-outfit-c6hs0HT9pZs">draxo6</a> and Pexels, with a <a href="https://www.pexels.com/photo/elegant-woman-in-traditional-indian-saree-28943579/">saree</a> and a <a href="https://www.pexels.com/photo/brown-johdpuri-suit-2060241/">Jodhpuri</a>.</p>
      </>}
      interaction={<>
        <p>Swipe or use the arrow keys to change garments. Shop this look opens the selected piece. Press / to search the 27 pieces or filter by size in the shop.</p>
        <p>Use the sample address at checkout. The bag, saved pieces and demo receipts stay in this browser. My wardrobe lets you clear them.</p>
      </>}
    >
      <iframe src={preview} title="XERNIA clothing store" />
    </ComponentDetail>
  );
}
