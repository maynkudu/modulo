import type { Metadata } from "next";
import Link from "next/link";
import { IsometricBuildsDemo } from "@/components/isometric-builds-demo";
import { SkillPrompt } from "@/components/skill-prompt";
import { StructuredData } from "@/components/structured-data";
import { isometricBuildsExamplePrompt } from "@/lib/skill-catalog";
import { absoluteUrl } from "@/lib/site";
import styles from "@/components/skill-detail.module.css";

const description = "Turn an idea into an animated isometric world. Explore an example prompt, physical construction stages and three working scenes.";
const path = "/skills/isometric-builds";

export const metadata: Metadata = {
  title: "Isometric builds skill", description,
  alternates: { canonical: absoluteUrl(path) },
  openGraph: { title: "Isometric builds skill | Modulo", description, url: absoluteUrl(path), images: [{ url: absoluteUrl("/media/isometric-builds.jpg"), width: 720, height: 480, alt: "A textured pixel watermill beside a recessed river" }] },
  twitter: { card: "summary_large_image", title: "Isometric builds skill | Modulo", description, images: [absoluteUrl("/media/isometric-builds.jpg")] },
};

export default function IsometricBuildsSkillPage() {
  return <main className={styles.page} id="content">
    <StructuredData data={{ "@context": "https://schema.org", "@type": "TechArticle", headline: "Isometric builds skill", description, url: absoluteUrl(path), image: absoluteUrl("/media/isometric-builds.jpg"), author: { "@type": "Person", name: "maynkudu" } }} />
    <Link href="/skills" className={styles.back}>← Skills</Link>
    <header className={styles.heading}>
      <h1>Isometric builds</h1>
      <p>Turn an idea into a miniature world that builds from the ground up. The skill works out the terrain, supports, construction sequence and moving parts before drawing the scene.</p>
      <div className={styles.actions}><a href="#example">Try the example prompt</a><a href="#result">See the result</a></div>
    </header>
    <section aria-labelledby="scene-idea">
      <h2 id="scene-idea">Start with an idea</h2>
      <p>Describe the place, its materials and what should move. This example asks for a coastal lighthouse, a keeper&apos;s cottage, a jetty and wildlife. You can change the subject while keeping the construction rules.</p>
    </section>
    <section id="example" aria-labelledby="example-prompt">
      <h2 id="example-prompt">Give the skill a prompt</h2>
      <SkillPrompt prompt={isometricBuildsExamplePrompt} copyMessage="Prompt copied. Replace the lighthouse idea with your own subject." />
    </section>
    <section aria-labelledby="scene-details">
      <h2 id="scene-details">What the skill works out</h2>
      <div className={styles.two}>
        <dl><dt>The undeveloped site</dt><dd>Ground has thickness. A river has a dry basin before water arrives. Wild foliage grows before construction. Paths and cultivated planting come later.</dd><dt>Supports and access</dt><dd>Foundations support walls, walls support framing, and framing supports the roof. Scaffold posts, braces, decks and ladders provide temporary access.</dd></dl>
        <dl><dt>Assembly and removal</dt><dd>Parts appear bottom-up at their final horizontal position. Temporary decks and braces leave before their posts, descending into the soil.</dd><dt>A working world</dt><dd>Mechanisms begin after assembly. Water, rooted foliage and wildlife continue through separate animation controls. Seeking reconstructs the same pose.</dd></dl>
      </div>
    </section>
    <section aria-labelledby="construction-order">
      <h2 id="construction-order">How the world builds</h2>
      <ol className={styles.flow} aria-label="Construction order"><li><span>Ground and wild nature</span></li><li><span>Foundations and scaffolding</span></li><li><span>Walls, roof and mechanism</span></li><li><span>Removal and landscaping</span></li></ol>
    </section>
    <section id="result" aria-labelledby="finished-world">
      <h2 id="finished-world">The working results</h2>
      <p>The lighthouse follows the prompt above. Use the Scene control to explore the watermill or observatory. Their briefs are included with the installed skill.</p>
      <IsometricBuildsDemo initialScene="lighthouse" />
      <div className={styles.two + " " + styles.behavior}><div><h3>Inspect construction</h3><p>Scrub the timeline through terrain, scaffolded walls, the roof and removal. Replay starts again. Pause holds construction and ambient motion together.</p></div><div><h3>Keep the scene alive</h3><p>The watermill turns beside its river, the lighthouse sweeps its beacon, and the observatory turns its dome and telescope. Reduced motion opens on a complete still.</p></div></div>
      <Link href="/components/isometric-builds" className={styles.inputLink}>Open the component playground</Link>
    </section>
    <section aria-labelledby="use-it">
      <h2 id="use-it">Build your own scene</h2>
      <p className={styles.note}>Invoke <code>$isometric-builds</code> in an agent with the skill installed. Provide your idea, material treatment and the actions that should continue after assembly. A new subject needs authored geometry. Editing a prompt here does not generate a scene in the browser.</p>
      <p className={styles.note}>The examples use authored construction and environmental motion. Live 60 fps delivery depends on the device and remains unverified on this software-rendered host.</p>
      <p className={styles.note}>The motion study began with <a href="https://x.com/anikrisn/status/2131736321294995573">Ani&apos;s isometric scene</a>. Pixel primitives derive from Pixel Plays under the MIT license. Original source and installable skill files remain private. <Link href="/access">Request source access</Link> through Modulo.</p>
    </section>
  </main>;
}
