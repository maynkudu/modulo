import { ComponentDetail } from "@/components/component-detail";
import { pond, getPreviewPath } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(pond);

export default function PondDocumentation() {
  return <ComponentDetail
    item={pond}
    layout="embedded-page"
    fullHref={getPreviewPath(pond.name)}
    idea={<p>maynkudu&apos;s portfolio beneath a pond. Fish move over the page, leaving ripples around real project links. The layout and water follow <a href="https://shud.in" target="_blank" rel="noreferrer">Shu Ding&apos;s portfolio</a>, with stronger fish wakes.</p>}
    interaction={<><p>Move the pointer to stir the water, click to splash, or hold to feed the fish. Use About, Work and Links to explore the portfolio.</p><p>Press W or use Resurface to turn the water off. Reduced motion starts with the dry page. Text refraction works in browsers with HTML-in-Canvas support, while other WebGL2 browsers show the pond over the page.</p></>}
  >
    <iframe src={getPreviewPath(pond.name)} title="Explore Pond" style={{ display: "block", width: "100%", height: 760, border: 0 }} />
  </ComponentDetail>;
}
