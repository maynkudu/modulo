import { ComponentDetail } from "@/components/component-detail";
import { SolasTFDemo } from "@/components/solas-tf-demo";
import { solasTF } from "@/lib/font-catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(solasTF);

export default function SolasTFPage() {
  return <ComponentDetail item={solasTF} layout="split" fullHref="/view/solas-tf"
    idea={<p>Solas TF is a Gothic display typeface drawn from the maynkudu wordmark. Its uneven stems pair with a sun on i, a tilted crescent on j and a diagonal cut through o.</p>}
    interaction={<><p>Type text to inspect the alphabet. Rhythm moves the sun and crescent and adjusts the letterforms. Animate runs a 4.6-second cycle. Insert the raised star at the cursor without adding space. Show wordmark reveals the contextual forms drawn for maynkudu.</p><p>Animation turns off when reduced motion is preferred. Reset restores bijou at full Rhythm. The installable specimen includes the variable webfont and works without a font service.</p></>}>
    <SolasTFDemo />
  </ComponentDetail>;
}
