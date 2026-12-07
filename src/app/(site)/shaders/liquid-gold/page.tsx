import { ComponentDetail } from "@/components/component-detail";
import { LiquidGoldDemo } from "@/components/liquid-gold-demo";
import { liquidGold } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(liquidGold);

export default function LiquidGoldPage() {
  return <ComponentDetail item={liquidGold} layout="self-contained" fullHref="/view/liquid-gold"
    idea={<><p>Thin gold reflections fold through a dark field. The original look preserves the reference animation as lossless texture frames, rendered with WebGL.</p>
      <p>Reference from <a href="https://www.pinterest.com/pin/955115033481934282/" target="_blank" rel="noreferrer">this Pinterest pin</a>, saved by <a href="https://www.pinterest.com/Arabawy_chat/" target="_blank" rel="noreferrer">mooody</a>. The original artist is not identified in the pin.</p></>}
    interaction={<><p>Pause the loop, change its speed or switch to Copper, Platinum and Refraction. Blend frames smooths the steps between the original images. Replay starts the loop again; Reset restores the original look and timing.</p><p>Reduced motion keeps the texture still. A still image remains when WebGL is unavailable.</p></>}>
    <LiquidGoldDemo />
  </ComponentDetail>;
}
