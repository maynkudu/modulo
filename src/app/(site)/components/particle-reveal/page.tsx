import { ComponentDetail } from "@/components/component-detail";
import { ParticleRevealDemo } from "@/components/reference-component-demos";
import { particleReveal } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(particleReveal);

export default function Page() {
  return <ComponentDetail item={particleReveal} layout="self-contained" fullHref="/view/particle-reveal"
    idea={<p>Image contours determine where the falling particles settle. Light trails, depth and bloom build the image before it resolves into a photograph.</p>}
    interaction={<p>Pause, replay or scrub the reveal. Adjust density, speed, glow, depth and contours, or upload an image. Reduced motion holds the completed image.</p>}
  ><ParticleRevealDemo /></ComponentDetail>;
}
