import { ComponentDetail } from "@/components/component-detail";
import { LiquidInputDemo } from "@/components/liquid-input-demo";
import { liquidInput } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(liquidInput);

export default function LiquidInputPage() {
  return <ComponentDetail
    item={liquidInput}
    layout="split"
    fullHref="/view/liquid-input"
    idea={<p>The cursor stretches into each new letter, then settles into the field&apos;s text. Fluid, Ribbon, Elastic, Ghost and Droplet give the same native input five motion treatments.</p>}
    interaction={<>
      <p>Type something, change the font or choose an effect. Ghost leaves fading cursor and letter trails. Replay demonstrates typing and deletion.</p>
      <p>Import <code>LiquidInput</code> from <code>@/components/liquid-input/LiquidInput</code>. Set <code>effect</code> to <code>fluid</code>, <code>ribbon</code>, <code>elastic</code>, <code>ghost</code> or <code>droplet</code>. <code>viscosity</code> ranges from 0 to 1 and defaults to 0.65. Use <code>className</code> for the input and <code>containerClassName</code> for its wrapper. The field inherits your font.</p>
      <p>Native input props, a forwarded input ref, controlled <code>value</code> with <code>onChange</code>, and uncontrolled <code>defaultValue</code> are supported. <code>motion=&quot;off&quot;</code> and the system reduced-motion preference disable the effect. Selection, composition and unsupported input types keep native editing.</p>
    </>}
  >
    <LiquidInputDemo />
  </ComponentDetail>;
}
