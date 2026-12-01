import { ComponentDetail } from "@/components/component-detail";
import { getPreviewPath, provingGround } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(provingGround);

export default function ProvingGroundDocumentation() {
  const play = getPreviewPath(provingGround.name);
  return <ComponentDetail item={provingGround} layout="embedded-page" fullHref={play}
    idea={<><p>Take the matte black M5 or the GT3 RS through the Old Quarter, Downtown, Portside and the coast. Connected streets lead to the drift park, coastal loop and original Breakwater circuit.</p>
      <p>Choose a destination on the world map and follow the GPS route. Collisions dent body panels and reduce engine power. Enough damage destroys the car in an explosion. Recover it to drive again.</p>
      <p>For timed laps, choose Drive circuit in the pause menu. Cross the start line to begin. Each car keeps its own best time on this device.</p></>}
    interaction={<ul>
      <li><strong>W / S</strong> accelerate and brake into reverse. <strong>A / D</strong> steer, including while parked.</li>
      <li><strong>Space</strong> toggles drift mode. It stays on until you press Space again.</li>
      <li>Click the world and move the mouse to look around the car. The view holds while stopped and returns behind the car as you drive. Scroll changes distance. <strong>C</strong> changes the driving camera.</li>
      <li><strong>F</strong> opens the free camera. Use <strong>W A S D</strong> to move and <strong>Q / E</strong> to change height. Press F to return to the car.</li>
      <li><strong>M</strong> opens the world map. Choose a destination to set a GPS route or travel directly there. Drag to pan and scroll to zoom.</li>
      <li><strong>Esc</strong> pauses or resumes. <strong>R</strong> repairs and recovers the car.</li>
      <li>Sound starts when you press Drive. Pausing or leaving the tab silences it. Sound returns when driving resumes.</li>
      <li>On touchscreens, hold a pedal with one thumb and steer with the other.</li>
    </ul>}>
    <iframe src={play} title="Play Proving Ground" allow="autoplay" style={{display:"block",width:"100%",height:"clamp(340px, 78svh, 700px)",border:0}} />
  </ComponentDetail>;
}
