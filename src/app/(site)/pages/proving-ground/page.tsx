import { ComponentDetail } from "@/components/component-detail";
import { getPreviewPath, provingGround } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(provingGround);

export default function ProvingGroundDocumentation() {
  const play = getPreviewPath(provingGround.name);
  return <ComponentDetail item={provingGround} layout="embedded-page" fullHref={play}
    idea={<p>Bring a car from Renders onto a 1.37 km closed circuit. Cross the start line to begin a timed lap. Your best time is saved separately for each car on this device.</p>}
    interaction={<p>Choose the BMW M5 or Porsche GT3 RS in the garage. W accelerates, S brakes into reverse, A and D steer, and Space brakes. Use Escape to pause or change cars, or R to restart at the grid. Touch pedals and steering buttons work together on phones.</p>}>
    <iframe src={play} title="Play Proving Ground" allow="autoplay" style={{display:"block",width:"100%",height:680,border:0}} />
  </ComponentDetail>;
}
