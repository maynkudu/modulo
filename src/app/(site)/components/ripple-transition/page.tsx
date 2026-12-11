import { ComponentDetail } from "@/components/component-detail";
import { RippleTransitionDemo } from "@/components/reference-component-demos";
import { rippleTransition } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(rippleTransition);

export default function Page() {
  return <ComponentDetail item={rippleTransition} layout="self-contained" fullHref="/view/ripple-transition"
    idea={<p>An expanding wave displaces pixels while revealing the next photo. The point you press becomes the origin of the wave.</p>}
    interaction={<p>Press the photo or use Previous and Next. Set the wave origin with X and Y, or press a point on the photo. Adjust strength, density, duration and softness. Arrow keys change photos when the image is focused. Reduced motion changes the photo immediately.</p>}
  ><RippleTransitionDemo /></ComponentDetail>;
}
