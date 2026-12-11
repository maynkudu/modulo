import { ComponentDetail } from "@/components/component-detail";
import { pond, getPreviewPath } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(pond);

export default function PondDocumentation() {
  return <ComponentDetail
    item={pond}
    layout="embedded-page"
    fullHref={getPreviewPath(pond.name)}
    idea={<p>Mayank&apos;s portfolio beneath a pond. Explore selected projects and experience while fish swim across the page and a butterfly rests on a flower.</p>}
    interaction={<><p>Use About, Work and Experience to explore the portfolio. Expand a project to see its preview. Move the pointer to stir the water, click to splash, or use Feed the fish. Approach or activate the butterfly to send it flying. Activate it again to call it back.</p><p>Press W or use Resurface to turn the water off. Reduced motion starts with a dry page and a resting butterfly. Text refraction works in browsers with HTML-in-Canvas support, while other WebGL2 browsers show the pond over the page.</p></>}
  >
    <iframe src={getPreviewPath(pond.name)} title="Explore Pond" loading="lazy" style={{ display: "block", width: "100%", height: 760, border: 0 }} />
  </ComponentDetail>;
}
