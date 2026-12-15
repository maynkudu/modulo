import { ComponentDetail } from "@/components/component-detail";
import { RootInfectionDemo } from "@/components/root-infection-demo";
import { getPreviewPath, rootInfection } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(rootInfection);

export default function RootInfectionPage() {
  return <ComponentDetail
    item={rootInfection}
    layout="scoped-experience"
    fullHref={getPreviewPath(rootInfection.name)}
    idea={<p>What happens to a page while you&apos;re away? Roots wind around buttons, ants carry off letters and spiders spin webs between words. Each of the 16 effects starts where you left your cursor.</p>}
    interaction={<>
      <p>Choose an effect and hold your cursor still for 2.4 seconds. On a touchscreen, tap where you want it to start.</p>
      <p>Try 10 sec, then move or tap to clear the effect. After 25 seconds of growth, you have to clear each area yourself. Try 30 sec and swipe through the roots to free a button.</p>
      <p>Choose Clear or press Escape to reset everything. With reduced motion on, the time buttons show still previews.</p>
    </>}
  >
    <RootInfectionDemo />
  </ComponentDetail>;
}
