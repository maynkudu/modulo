import { ComponentDetail } from "@/components/component-detail";
import { getPreviewPath, provingGround } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(provingGround);

export default function ProvingGroundDocumentation() {
  const play = getPreviewPath(provingGround.name);
  return <ComponentDetail item={provingGround} layout="embedded-page" fullHref={play}
    idea={<><p>Take the matte black M5 or the GT3 RS onto Breakwater, a 1.64 km coastal circuit. The arch bridge leads uphill to the ridge. On the return straight, the orange chevrons mark the ramp lane.</p>
      <p>Cross the start line to time your lap. Each car keeps its own best time on this device.</p></>}
    interaction={<ul>
      <li><strong>W / S</strong> accelerate and brake into reverse. <strong>A / D</strong> steer, including while parked.</li>
      <li><strong>Space</strong> locks the rear wheels to drift. <strong>C</strong> changes the camera.</li>
      <li><strong>Esc</strong> pauses or resumes. <strong>R</strong> repairs the car and restarts the lap.</li>
      <li>On touchscreens, hold a pedal with one thumb and steer with the other.</li>
    </ul>}>
    <iframe src={play} title="Play Proving Ground" allow="autoplay" style={{display:"block",width:"100%",height:"clamp(340px, 78svh, 700px)",border:0}} />
  </ComponentDetail>;
}
