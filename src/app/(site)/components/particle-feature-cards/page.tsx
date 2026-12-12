import { ComponentDetail } from "@/components/component-detail";
import { ParticleFeatureCardsDemo } from "@/components/particle-feature-cards-demo";
import { particleFeatureCards } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(particleFeatureCards);

export default function ParticleFeatureCardsPage() {
  return <ComponentDetail
    item={particleFeatureCards}
    layout="split"
    fullHref="/view/particle-feature-cards"
    idea={<p>Each card carries a measured symbol field. Move across it and color lights up around the pointer while the card holds its shape.</p>}
    interaction={<><p>Hover or drag across a card. Focus one and use the arrow keys, or explore by touch. The response fades after you leave the field.</p><p>Pause the ambient glints or preview reduced motion. The system preference is respected by default.</p></>}
  >
    <ParticleFeatureCardsDemo />
  </ComponentDetail>;
}
