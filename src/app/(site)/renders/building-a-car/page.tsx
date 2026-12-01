import { ComponentDetail } from "@/components/component-detail";
import { NissanGTRR35Demo } from "@/components/nissan-gtr-r35-demo";
import { getPreviewPath, nissanGTRR35 } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(nissanGTRR35);

export default function BuildingACarPage() {
  return <ComponentDetail item={nissanGTRR35} layout="self-contained" fullHref={getPreviewPath(nissanGTRR35.name)}
    idea={<p>A bottom-up 2020 Nissan GT-R R35 NISMO mechanical reconstruction, guided by <a href="https://global.nissannews.com/en/releases/2020-nissan-gt-r-nismo-strengthens-grip-on-speed">Nissan&apos;s factory references</a> and parts diagrams. Inspect the underbody, unibody structure, VR38DETT V6 and GT3-derived turbos, front steering, rear subframe and multi-link suspension, GR6 transaxle, exhaust, brake circuits and mounted battery hardware. Hidden dimensions and mounting geometry remain reconstruction estimates.</p>}
    interaction={<p>Explore the assembly from above, below, or from either end. Hide the base, unibody, engine, wheels, driveline, front suspension, rear suspension and aero covers independently. Click the car viewport to capture the mouse. Move the mouse to look, hold W/S to accelerate or reverse the wheels, and A/D to steer. Press Esc to release the mouse. Touch gestures and the manual controls remain available.</p>}>
    <NissanGTRR35Demo />
  </ComponentDetail>;
}
