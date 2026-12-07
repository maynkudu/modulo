import { ComponentDetail } from "@/components/component-detail";
import { HarmoniumDemo } from "@/components/harmonium-demo";
import { harmonium } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(harmonium);

export default function HarmoniumPage() {
  return <ComponentDetail
    item={harmonium}
    layout="self-contained"
    fullHref="/play/harmonium"
    idea={<><p>A harmonium to play with your keyboard or touch. Open a MIDI file to hear its notes, then switch to Practice and play them yourself.</p><p>The instrument takes inspiration from <a href="https://webharmonium.cc/" target="_blank" rel="noreferrer">Web Harmonium</a> by Rajaraman Iyer. Its minimal layout follows <a href="https://2048.maynkudu.com/" target="_blank" rel="noreferrer">2048</a> and <a href="https://chess.aryank.space/" target="_blank" rel="noreferrer">BLANK Chess</a>.</p></>}
    interaction={<><p>Use the letters shown on the keys, press a focused key with Enter or Space, or play by touch. On smaller screens, swipe above the keys to reach the rest of the keyboard. Settings include note names, keyboard hints, key lighting, volume, themes, a Sa drone and adjustable Room or Hall reverb.</p><p>Listen plays the imported score. Practice waits for each note or chord before continuing. Change the lesson speed, seek through it, or restart. MIDI files stay in your browser. This version does not transcribe audio recordings.</p><p>Reduced motion removes decorative effects while keeping the instrument and lessons usable. Sound starts after interaction.</p></>}
  >
    <HarmoniumDemo />
  </ComponentDetail>;
}
