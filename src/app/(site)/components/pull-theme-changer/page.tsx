import { ComponentDetail } from "@/components/component-detail";
import { PullThemeChangerDemo } from "@/components/reference-component-demos";
import { pullThemeChanger } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(pullThemeChanger);

export default function Page() {
  return <ComponentDetail item={pullThemeChanger} layout="self-contained" fullHref="/view/pull-theme-changer"
    idea={<p>A hanging cord changes the lighting scene. The handle springs back as the new scene spreads from the cord across the background and dot matrix card.</p>}
    interaction={<p>Pull the handle down and release, click it or choose a scene below the clock. A short pull returns without changing the theme. Keyboard arrows cycle modes and reduced motion skips the reveal.</p>}
  ><PullThemeChangerDemo /></ComponentDetail>;
}
