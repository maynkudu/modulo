import { BMWM5CompetitionDemo } from "@/components/bmw-m5-competition-demo";
import { ComponentDetail } from "@/components/component-detail";
import { bmwM5Competition } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(bmwM5Competition);

export default function BMWM5CompetitionPage() {
  return <ComponentDetail item={bmwM5Competition} layout="self-contained" fullHref="/view/bmw-m5-competition"
    idea={<p>Both editions reproduce the G90 M5 Sedan in the reference photographs, with a 3,006 mm wheelbase and 20-inch front and 21-inch rear wheels. Each has a right-hand-drive cockpit, four hinged doors, an opening bonnet over the engine bay and a lined luggage compartment. <a href="/artwork/bmw-m5-competition/studio.webp">View studio renders of both editions</a>.</p>}
    interaction={<p>Drag to orbit, or focus the car and use the arrow keys to look around. Hold W to drive forward or S to brake and reverse. A and D steer, Space brakes, and P parks. Choose Driver for the view from the right-hand seat. On touchscreens, select Drive or Reverse and use the on-screen pedals.</p>}>
    <BMWM5CompetitionDemo />
  </ComponentDetail>;
}
