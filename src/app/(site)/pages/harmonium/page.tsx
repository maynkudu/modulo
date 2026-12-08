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
    idea={<><p>A browser harmonium for keyboard or touch. Learn a few guided notes, play freely, or open a local MIDI file. Rhythm practice adds a count-in and metronome to a short phrase from Arz Kiya Hai.</p><p>The instrument takes inspiration from <a href="https://webharmonium.cc/" target="_blank" rel="noreferrer">Web Harmonium</a> by Rajaraman Iyer. Its minimal layout follows <a href="https://2048.maynkudu.com/" target="_blank" rel="noreferrer">2048</a> and <a href="https://chess.aryank.space/" target="_blank" rel="noreferrer">BLANK Chess</a>.</p></>}
    interaction={<><p>Use the letters shown on the keys, press a focused key with Enter or Space, or play by touch. On smaller screens, swipe above the keys to reach the rest of the keyboard. Settings include note names, keyboard hints, key lighting, volume, themes, a Sa drone and adjustable Room or Hall reverb.</p><p>In Learn, choose Learn notes for unhurried practice or Play in time for a four-beat count-in and metronome. Choose half, three-quarter or full speed. Wrong notes flash red without advancing the phrase. Accuracy and on-time scores update as you play.</p><p>Listen plays the imported score. MIDI Practice waits for each note or chord before continuing. MIDI files stay in your browser. This version does not transcribe audio recordings.</p><p>Reduced motion keeps the instrument and lessons usable. Sound starts after interaction.</p></>}
  >
    <HarmoniumDemo />
  </ComponentDetail>;
}
