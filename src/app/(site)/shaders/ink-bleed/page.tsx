import { ComponentDetail } from "@/components/component-detail";
import { InkBleedDemo } from "@/components/ink-bleed-demo";
import { inkBleed } from "@/lib/reference-modules-catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(inkBleed);

export default function InkBleedPage() {
  return <ComponentDetail
    item={inkBleed}
    layout="split"
    fullHref="/view/ink-bleed"
    idea={<p>Ink gathers around serif lettering and spreads into the paper. The browser shader adapts the ink treatment shown by Synkit, with editable text and procedural grain.</p>}
    interaction={<><p>Type in the text field, change the ink color, or adjust spread, absorbency, feathering, halo, slur and paper relief. Clearing the text leaves blank paper. Reset restores the original settings.</p><p>The effect redraws when a setting changes and stays still between edits, including with reduced motion.</p></>}
  >
    <InkBleedDemo />
  </ComponentDetail>;
}
