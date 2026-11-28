import { ComponentDetail } from "@/components/component-detail";
import { LiquidGlassDemo } from "@/components/liquid-glass-demo";
import { liquidGlass } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(liquidGlass);

export default function LiquidGlassPage() {
  return <>
    <ComponentDetail
      item={liquidGlass}
      layout="split"
      fullHref="/view/liquid-glass"
      idea={<p>The lens traces refraction through the rendered scene beneath it. Reflections follow the glass surface, while Chroma separates the transmitted red, green and blue samples.</p>}
      interaction={<><p>Move the pointer across the lens or focus the preview and use the arrow keys. Choose typography, a photograph, an illustration or a local image. The image stays in your browser.</p><p>Lucid adds a small corner deformation. Mist blurs the scene beneath the glass. Reduced motion stops the pointer-follow movement.</p></>}
    >
      <LiquidGlassDemo />
    </ComponentDetail>
  </>;
}
