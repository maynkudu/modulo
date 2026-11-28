import { ComponentDetail } from "@/components/component-detail";
import { LiquidInputDemo } from "@/components/liquid-input-demo";
import { liquidInput, getPreviewPath } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(liquidInput);

export default function AftertypePage() {
  return <ComponentDetail
    item={liquidInput}
    layout="split"
    fullHref={getPreviewPath(liquidInput.name)}
    idea={<p>The cursor stretches into each new letter, then settles into the field&apos;s text. Fluid, Ribbon, Elastic, Ghost and Droplet give the same native input five motion treatments.</p>}
    interaction={<p>Type something, change the font or choose an effect. Replay demonstrates typing and deletion.</p>}
  >
    <LiquidInputDemo />
  </ComponentDetail>;
}
