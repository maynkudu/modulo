import { ComponentDetail } from "@/components/component-detail";
import { SolasTFDemo } from "@/components/solas-tf-demo";
import { solasTF } from "@/lib/font-catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(solasTF);

export default function SolasTFPage() {
  return <ComponentDetail item={solasTF} layout="split" fullHref="/view/solas-tf"
    idea={<p>Solas TF is a Gothic display typeface drawn from the maynkudu wordmark. Uneven stems, tight spacing and a diagonal through the o give ordinary words the same character. It includes English letters, numbers and punctuation.</p>}
    interaction={<><p>Type your own text, place the cursor and insert a star. The star rises above that position without adding space. Rhythm adjusts the vertical alignment of n and k. Show wordmark reveals the contextual letterforms drawn for maynkudu.</p><p>Reset restores solas at full Rhythm. The installable specimen includes the variable webfont and works without a font service.</p></>}>
    <SolasTFDemo />
  </ComponentDetail>;
}
