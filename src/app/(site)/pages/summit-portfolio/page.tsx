import { ComponentDetail } from "@/components/component-detail";
import { SummitPortfolioDemo } from "@/components/summit-portfolio-demo";
import { summitPortfolio } from "@/lib/reference-modules-catalog";
import { getPreviewPath } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(summitPortfolio);

export default function SummitPortfolioDocumentation() {
  return <ComponentDetail
    item={summitPortfolio}
    layout="split"
    fullHref={getPreviewPath(summitPortfolio.name)}
    idea={<p>A point-cloud mountain introduces a single portfolio landing screen. The camera moves back and up before revealing maynkudu&apos;s work. This is an adaptation of the supplied mountain reference.</p>}
    interaction={<><p>Choose Summit, Workbench, or After dark. Replay restarts the ascent, and Skip intro reveals the headline immediately.</p><p>Reduced motion shows the settled mountain and text. The links open Modulo and GitHub. The introduction stays readable when WebGL is unavailable.</p></>}
  >
    <SummitPortfolioDemo />
  </ComponentDetail>;
}
