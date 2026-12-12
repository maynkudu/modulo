import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SceneryFooterDemo } from "@/components/scenery-footer-demo";
import { SkillPrompt } from "@/components/skill-prompt";
import { StructuredData } from "@/components/structured-data";
import { sceneryFooterExamplePrompt } from "@/lib/skill-catalog";
import { absoluteUrl } from "@/lib/site";
import styles from "@/components/skill-detail.module.css";

const description = "Use a landscape image, a wordmark and your site's links to build an interactive scenery footer. Explore the example prompt, inputs, diagrams and finished scenes.";
const path = "/skills/scenery-footer";

export const metadata: Metadata = {
  title: "Scenery footer skill",
  description,
  alternates: { canonical: absoluteUrl(path) },
  openGraph: { title: "Scenery footer skill | Modulo", description, url: absoluteUrl(path), images: [{ url: absoluteUrl("/skills/scenery-footer/overview.jpg"), width: 1512, height: 1520, alt: "Eight finished scenery footer variants" }] },
  twitter: { card: "summary_large_image", title: "Scenery footer skill | Modulo", description, images: [absoluteUrl("/media/scenery-footer.jpg")] },
};

export default function SceneryFooterSkillPage() {
  return <main className={styles.page} id="content">
    <StructuredData data={{ "@context": "https://schema.org", "@type": "TechArticle", headline: "Scenery footer skill", description, url: absoluteUrl(path), image: absoluteUrl("/media/scenery-footer.jpg"), author: { "@type": "Person", name: "maynkudu" } }} />
    <Link href="/skills" className={styles.back}>← Skills</Link>
    <header className={styles.heading}>
      <h1>Scenery footer</h1>
      <p>Turn a landscape image and your site&apos;s text into an interactive footer. The skill works through the crop, skyline mask, palette and framing before building the scene.</p>
      <div className={styles.actions}><a href="#example">Try the example prompt</a><a href="#result">See the result</a></div>
    </header>

    <section aria-labelledby="image-inputs">
      <h2 id="image-inputs">Start with an image</h2>
      <p>Attach a landscape with enough open sky for the name. These are the actual image inputs used by the coast and Yosemite presets.</p>
      <div className={styles.two}>
        <figure>
          <Image src="/skills/scenery-footer/coast-input.jpg" alt="Monet's coastal painting with cliffs and open sky" width={900} height={664} unoptimized />
          <figcaption>Coast input. Claude Monet, <a href="https://clevelandart.org/art/1947.196">Low Tide at Pourville, near Dieppe, 1882</a>. Cleveland Museum of Art, CC0.</figcaption>
          <a className={styles.inputLink} href="/skills/scenery-footer/coast-input.jpg" download>Download coast input</a>
        </figure>
        <figure>
          <Image src="/skills/scenery-footer/yosemite-input.jpg" alt="Bierstadt's painting of Yosemite mountains and a lake" width={1263} height={855} unoptimized />
          <figcaption>Yosemite input. Albert Bierstadt, <a href="https://clevelandart.org/art/1922.684">Mount Starr King, Yosemite</a>. Cleveland Museum of Art, CC0.</figcaption>
          <a className={styles.inputLink} href="/skills/scenery-footer/yosemite-input.jpg" download>Download Yosemite input</a>
        </figure>
      </div>
    </section>

    <section id="example" aria-labelledby="example-prompt">
      <h2 id="example-prompt">Give the skill a prompt</h2>
      <p>This demo prompt describes the coast result below. Attach the coast image above when using it.</p>
      <SkillPrompt prompt={sceneryFooterExamplePrompt} />
      <p>Supply your own wordmark, credit line and link destinations to adapt this example.</p>
    </section>

    <section aria-labelledby="scene-details">
      <h2 id="scene-details">What the skill works out</h2>
      <div className={styles.two}>
        <dl>
          <dt>Crop and framing</dt><dd>Keep the coastline recognizable and enough sky visible for the whole name. Check the portrait crop separately.</dd>
          <dt>Foreground mask</dt><dd>Trace the cliff edge so it covers the lower parts of the letters.</dd>
          <dt>Scene palette</dt><dd>Measure the painting&apos;s colors, then choose corresponding inks for dusk and night.</dd>
        </dl>
        <div><h3>The supplied text</h3><div className={styles.word}>maynkudu</div>
          <p>© 2026 Mayank. Frontend and design engineer.</p>
          <p>Portfolio · Modulo · GitHub · Email</p>
          <p>The template accepts your own destinations. This example uses the links included in the prompt.</p>
        </div>
      </div>
    </section>

    <section aria-labelledby="layering">
      <h2 id="layering">How the layers work</h2>
      <p className={styles.note}>The sky, wordmark and terrain use the same painting coordinates. The foreground mask hides the lower strokes where the ridge crosses the name.</p>
      <ol className={styles.layers} aria-label="Back-to-front layer order">
        <li><strong>Sky</strong><p>The background sits behind the name.</p></li>
        <li><strong>Wordmark</strong><p>The name follows the painting&apos;s framing.</p></li>
        <li><strong>Terrain</strong><p>The mask covers the lower strokes.</p></li>
      </ol>
      <figure>
        <div className={styles.occlusion} role="img" aria-label="Simplified terrain covers the lower strokes of the word maynkudu">
          <span aria-hidden="true">maynkudu</span>
          <svg viewBox="0 0 1000 180" preserveAspectRatio="none" aria-hidden="true"><path d="M0 120L90 105L170 132L290 80L400 120L490 95L600 125L690 50L770 106L860 78L1000 115V180H0Z" /></svg>
        </div>
        <figcaption>A simplified masking diagram. The finished footer uses the painting&apos;s traced skyline.</figcaption>
      </figure>
      <ol className={styles.flow} aria-label="Rendering pipeline">
        <li><span>Image and skyline mask</span></li><li><span>Sky, text and terrain</span></li><li><span>16 inks and Bayer dither</span></li><li><span>Interactive footer</span></li>
      </ol>
      <p className={styles.note}>An 8 × 8 Bayer pattern distributes pairs of inks. Switching palettes keeps the painting&apos;s structure while changing the light.</p>
    </section>

    <section id="result" aria-labelledby="finished-coast">
      <h2 id="finished-coast">The finished coast</h2>
      <p>Try the packaged coast result, then choose another landscape. Move across the painting, click to change the light, or use the footer&apos;s keyboard controls.</p>
      <SceneryFooterDemo initialScene="coast" />
      <div className={`${styles.two} ${styles.behavior}`}>
        <div><h3>Move and click</h3><p>Pointer movement resolves nearby pixels and lifts letters. Clicking sends a radial change of light across the painting in 1.7 seconds.</p></div>
        <div><h3>Play or pause</h3><p>Automatic light changes use an 18-second interval and a slower 5-second wave. Pause holds the phase. Offscreen and hidden scenes stop their loop. Reduced motion keeps a complete still.</p></div>
      </div>
      <Link href="/components/scenery-footer" className={styles.inputLink}>Open the component playground</Link>
    </section>

    <section aria-labelledby="more-scenes">
      <h2 id="more-scenes">More scenery, the same workflow</h2>
      <figure><Image src="/skills/scenery-footer/overview.jpg" alt="Eight finished scenery footers with maynkudu behind painted terrain" width={1512} height={1520} unoptimized />
        <figcaption>Valley, Normandy coast, Yosemite, Wilderness, Ruby range, Storm forest, Vesuvius and Moonlit falls. Each preset keeps its own crop, skyline and palette.</figcaption>
      </figure>
    </section>

    <section aria-labelledby="use-it">
      <h2 id="use-it">Use it for your site</h2>
      <p className={styles.note}>Attach your landscape, provide your wordmark and destinations, and ask for the scene details that matter. Inspect the result at wide and portrait sizes before adding more variants.</p>
      <p className={styles.note}>Invoke <code>$scenery-footer</code> in an agent with the skill installed. Original implementation and installable files remain private. <Link href="/access">Request source access</Link> through Modulo.</p>
    </section>
  </main>;
}
