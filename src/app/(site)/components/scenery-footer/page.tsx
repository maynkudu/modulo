import { ComponentDetail } from "@/components/component-detail";
import { SceneryFooterDemo } from "@/components/scenery-footer-demo";
import { sceneryFooter } from "@/lib/scenery-footer-catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(sceneryFooter);

export default function SceneryFooterPage() {
  return <ComponentDetail item={sceneryFooter} layout="self-contained" fullHref="/view/scenery-footer"
    idea={<><p>A large wordmark sits between painted sky and foreground terrain. Eight landscapes keep their own colors, skyline and portrait framing.</p><p>The renderer and original valley derive from <a href="https://github.com/palakonweb/Rewamp-UI">Palak&apos;s Rewamp UI footer</a>. The painting variants use works from the Cleveland Museum of Art.</p></>}
    interaction={<><p>Choose a landscape, move across the painting to resolve the dither, or click to change the light. Day, Dusk and Night also cycle automatically.</p><p>Pause holds the current scene. The time button works with a keyboard, reduced motion keeps a still composition, and playback stops while the footer is offscreen.</p></>}>
    <SceneryFooterDemo />
  </ComponentDetail>;
}
