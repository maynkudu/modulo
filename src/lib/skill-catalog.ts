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
}] as const satisfies readonly CatalogIndexEntry[];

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
