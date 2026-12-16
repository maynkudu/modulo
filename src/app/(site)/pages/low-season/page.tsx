import { ComponentDetail } from "@/components/component-detail";
import { lowSeason } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(lowSeason);

export default function LowSeasonDocumentation() {
  return (
    <ComponentDetail
      item={lowSeason}
      layout="embedded-page"
      fullHref="/play/low-season"
      idea={<p>Low Season is an imagined listening bar for full albums, wine by the glass, and evenings with room to breathe.</p>}
      interaction={<p>Choose a record with its card, the previous and next controls, or the arrow keys. Scroll through the cellar scene. Reduced motion keeps the still image and skips WebGL.</p>}
    >
      <iframe
        src="/play/low-season"
        title="Low Season listening bar preview"
        loading="lazy"
        style={{ display: "block", width: "100%", height: 760, border: 0 }}
      />
    </ComponentDetail>
  );
}
