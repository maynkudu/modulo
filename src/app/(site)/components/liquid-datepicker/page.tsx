import { ComponentDetail } from "@/components/component-detail";
import { LiquidDatepickerDemo } from "@/components/liquid-datepicker-demo";
import { liquidDatepicker } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(liquidDatepicker);

export default function LiquidDatepickerPage() {
  return <ComponentDetail
    item={liquidDatepicker}
    layout="split"
    fullHref="/view/liquid-datepicker"
    idea={<p>A date control opens into a calendar through a fluid spread of droplets. The calendar stays direct to use after the transition finishes.</p>}
    interaction={<><p>Open the calendar, move between months, or choose the heading to browse a year. Select a day to update the trigger. The calendar stays open so another date can be selected.</p><p>Escape or click outside to close. Arrow keys move between dates, Home and End move across a week, and Page Up and Page Down move across months. Reduced motion skips the liquid transition.</p></>}
  >
    <LiquidDatepickerDemo />
  </ComponentDetail>;
}
