import { ComponentDetail } from "@/components/component-detail";
import { cubeArchive } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(cubeArchive);

export default function CubeArchiveDocumentation() {
  return <ComponentDetail
    item={cubeArchive}
    layout="embedded-page"
    fullHref="/play/cube-archive"
    interaction={<p>Scroll, swipe, use the arrow keys, or choose a numbered index. Activate the selected image to open its case. Back returns to the same project, while Info opens its description.</p>}
    idea={<p>Each project occupies a face of the selector. The selected image turns forward as you move through the archive, then opens into a larger case view.</p>}
  >
    <iframe
      src="/play/cube-archive"
      title="Cube Archive project selector and case view"
      allow="autoplay"
      style={{ display: "block", width: "100%", height: 760, border: 0 }}
    />
  </ComponentDetail>;
}
