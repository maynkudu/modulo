import type { CatalogIndexEntry } from "@/components/catalog-index-client";

/** Public presentation metadata. Installable skill files remain in the private repository. */
export const skillCatalogEntries = [{
  name: "scenery-footer-skill",
  title: "Scenery footer skill",
  description: "Build an illustrated footer from a landscape image, a wordmark and your site's links.",
  keywords: ["skill", "scenery", "footer", "landscape", "dither", "image input", "prompt"],
  addedAt: "2026-12-13",
  category: "skills",
  href: "/skills/scenery-footer",
  thumbnail: { src: "/media/scenery-footer.jpg", width: 720, height: 480 },
  video: { src: "/media/scenery-footer.mp4", width: 720, height: 480 },
}, {
  name: "isometric-builds-skill",
  title: "Isometric builds skill",
  description: "Turn an idea into a miniature world that builds from the ground up and keeps moving.",
  keywords: ["skill", "isometric", "construction", "pixel", "scaffolding", "prompt", "watermill", "lighthouse", "observatory"],
  addedAt: "2026-12-12",
  category: "skills",
  href: "/skills/isometric-builds",
  thumbnail: { src: "/media/isometric-builds.jpg", width: 720, height: 480 },
  video: { src: "/media/isometric-builds.mp4", width: 720, height: 480 },
}] as const satisfies readonly CatalogIndexEntry[];

export const isometricBuildsExamplePrompt = `Use $isometric-builds to make a coastal stone lighthouse with a copper lantern, a red roofed keeper's cottage, a timber jetty, sea grass, gulls and a small crab.

Keep warm, weathered pixel materials and a fixed isometric camera. Begin with undeveloped coastal ground and a recessed seabed. Grow wild vegetation and establish the water before construction.

Build foundations, supported masonry courses, framing and roofs bottom-up at their final horizontal positions. Add scaffold posts, braces, working decks and a ladder before high work. Preserve windows as actual openings. Install the gallery and lantern before the beacon turns.

Remove scaffold decks and braces before posts, sinking them vertically into the soil. Add the path and cultivated planting last. Keep shoreline foam, flying gulls, a grounded crab, rooted foliage and the rotating beacon moving after completion.

Include play, pause, seek, speed, rebuild and independent motion controls. Reduced motion should open on the complete still scene. Target smooth 60 fps playback and measure the actual result.

Show plain ground, scaffolded construction and the completed world at wide and portrait sizes.`;

export const sceneryFooterExamplePrompt = `Use $scenery-footer to build a footer from the attached coastal painting.

Use maynkudu as the large wordmark, behind the cliff and above the sea. Keep the painting's colors and texture. Make the word readable on desktop and mobile.

Add these links:
Portfolio: https://tldr.maynkudu.com
Modulo: https://modulo.maynkudu.com
GitHub: https://github.com/maynkudu
Email: mailto:maynkudu@gmail.com

Use this credit line: © 2026 Mayank. Frontend and design engineer.

Include Day, Dusk and Night palettes, pointer-responsive dithering, a click-triggered change of light, and a pause control. Respect reduced motion and stop animation while the footer is offscreen.

Show the finished footer at wide and portrait sizes.`;
