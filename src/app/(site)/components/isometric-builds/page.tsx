import { ComponentDetail } from "@/components/component-detail";
import { IsometricBuildsDemo } from "@/components/isometric-builds-demo";
import { isometricBuilds } from "@/lib/isometric-builds-catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(isometricBuilds);

export default function IsometricBuildsPage() {
  return <ComponentDetail item={isometricBuilds} layout="self-contained" fullHref="/view/isometric-builds"
    idea={<><p>Wild nature grows on undeveloped terrain. Foundations, walls and roofs follow their supports. Temporary scaffolding sinks into the ground when the work is finished.</p><p>A watermill, coastal lighthouse and woodland observatory show the skill in use. The motion reference is by Ani. Pixel primitives derive from Pixel Plays under the MIT license.</p></>}
    interaction={<><p>Choose a scene, watch it build or scrub the timeline. Pause freezes the whole scene. Replay starts construction again.</p><p>Separate controls hold water, plants, mechanisms and wildlife still. Reduced motion opens on the completed scene. The skill page includes an example prompt for another subject.</p></>}>
    <IsometricBuildsDemo />
  </ComponentDetail>;
}
