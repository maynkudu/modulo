import { ComponentDetail } from "@/components/component-detail";
import { getPreviewPath, provingGround } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(provingGround);

export default function ProvingGroundDocumentation() {
  const play = getPreviewPath(provingGround.name);
  return <ComponentDetail item={provingGround} layout="embedded-page" fullHref={play}
    idea={<p>Bring a car from Renders onto a 1.37 km closed circuit. Pass the grandstand, dockyard and paddock bridge. The suspension responds to kerbs and the body dents where it strikes the rails. Cross the start line to begin a timed lap. Your best time is saved separately for each car on this device.</p>}
    interaction={<p>Choose the high-resolution matte black BMW M5 or Porsche GT3 RS in the garage. W accelerates, S brakes into reverse, A and D steer, and Space locks the rear wheels for a drift. C cycles through chase, wide and bonnet views. Use Escape to pause or change cars, or R to repair crash damage and restart at the grid. Speed effects can be switched off in the pause menu. Touch pedals and steering buttons work together on phones.</p>}>
    <iframe src={play} title="Play Proving Ground" allow="autoplay" style={{display:"block",width:"100%",height:680,border:0}} />
  </ComponentDetail>;
}
