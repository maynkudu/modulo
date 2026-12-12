import type { RegistryItem } from "shadcn/schema";
import type { CatalogItem } from "./catalog";

export const refractiveEdgeCarousel = {
  "name": "refractive-edge-carousel" as const,
  "type": "registry:component",
  "title": "Refractive Edge Carousel",
  "description": "A sharp center image with bending, blurred neighboring cards and keyboard or drag navigation.",
  "dependencies": [],
  "registryDependencies": [],
  "files": [
    {
      "path": "src/registry/refractive-edge-carousel/RefractiveEdgeCarousel.tsx",
      "target": "components/refractive-edge-carousel/RefractiveEdgeCarousel.tsx",
      "type": "registry:component"
    },
    {
      "path": "src/registry/refractive-edge-carousel/refractive-edge-carousel-engine.ts",
      "target": "components/refractive-edge-carousel/refractive-edge-carousel-engine.ts",
      "type": "registry:lib"
    },
    {
      "path": "src/registry/refractive-edge-carousel/refractive-edge-carousel.module.css",
      "target": "components/refractive-edge-carousel/refractive-edge-carousel.module.css",
      "type": "registry:file"
    }
  ]
} satisfies RegistryItem;

export const refractiveCarouselCatalogItem = {
  component: refractiveEdgeCarousel,
  "addedAt": "2026-12-12",
  "keywords": [
    "carousel",
    "refraction",
    "images",
    "gallery",
    "drag",
    "UGRFR",
    "ChapterUp"
  ],
  "seoDescription": "Explore an image carousel with refracted edges, existing UGRFR and ChapterUp imagery, keyboard navigation, adjustable timing and reduced motion.",
  "attribution": {
    "name": "Naymur",
    "url": "https://x.com/naymur_dev",
    "source": "https://x.com/naymur_dev/status/2131517210338415033"
  },
  "media": {
    "thumbnail": {
      "src": "/media/refractive-edge-carousel.jpg",
      "alt": "UGRFR photographs in a carousel with a sharp center and blurred edges.",
      "width": 720,
      "height": 540,
      "type": "image/jpeg"
    },
    "video": {
      "src": "/media/refractive-edge-carousel.mp4",
      "width": 720,
      "height": 540,
      "type": "video/mp4",
      "duration": 5
    }
  }
} satisfies CatalogItem;

export const inkBleed = {
  "name": "ink-bleed" as const,
  "type": "registry:component",
  "title": "Ink Bleed",
  "description": "Editable serif text with ink spread, feathering, halos and procedural paper grain.",
  "dependencies": [],
  "registryDependencies": [],
  "files": [
    {
      "path": "src/registry/ink-bleed/InkBleed.tsx",
      "target": "components/ink-bleed/InkBleed.tsx",
      "type": "registry:component"
    },
    {
      "path": "src/registry/ink-bleed/ink-bleed-engine.ts",
      "target": "components/ink-bleed/ink-bleed-engine.ts",
      "type": "registry:lib"
    },
    {
      "path": "src/registry/ink-bleed/ink-bleed-shader.ts",
      "target": "components/ink-bleed/ink-bleed-shader.ts",
      "type": "registry:lib"
    },
    {
      "path": "src/registry/ink-bleed/ink-text-distance.ts",
      "target": "components/ink-bleed/ink-text-distance.ts",
      "type": "registry:lib"
    },
    {
      "path": "src/registry/ink-bleed/ink-bleed.css",
      "target": "components/ink-bleed/ink-bleed.css",
      "type": "registry:file"
    }
  ]
} satisfies RegistryItem;

export const inkBleedCatalogItem = {
  component: inkBleed,
  "addedAt": "2026-12-12",
  "keywords": [
    "ink",
    "bleed",
    "text",
    "typography",
    "paper",
    "shader",
    "WebGL"
  ],
  "seoDescription": "Type your own text into an interactive ink shader. Adjust spread, absorbency, feathering, halo, slur, paper relief and ink color.",
  "attribution": {
    "name": "Synkit",
    "url": "https://x.com/a2can3",
    "source": "https://x.com/a2can3/status/2131688449388204305"
  },
  "media": {
    "thumbnail": {
      "src": "/media/ink-bleed.jpg",
      "alt": "Red Ink Bleed lettering spreading into textured cream paper.",
      "width": 720,
      "height": 820,
      "type": "image/jpeg"
    },
    "video": {
      "src": "/media/ink-bleed.mp4",
      "width": 720,
      "height": 820,
      "type": "video/mp4",
      "duration": 5
    }
  }
} satisfies CatalogItem;

export const summitPortfolio = {
  "name": "summit-portfolio" as const,
  "type": "registry:page",
  "title": "Summit portfolio",
  "description": "A portfolio landing screen introduced by a point-cloud mountain and camera ascent.",
  "dependencies": [],
  "registryDependencies": [],
  "files": [
    {
      "path": "src/registry/summit-portfolio/page.tsx",
      "target": "app/summit-portfolio/page.tsx",
      "type": "registry:page"
    },
    {
      "path": "src/registry/summit-portfolio/SummitPortfolio.tsx",
      "target": "app/summit-portfolio/SummitPortfolio.tsx",
      "type": "registry:component"
    },
    {
      "path": "src/registry/summit-portfolio/summit-terrain.ts",
      "target": "app/summit-portfolio/summit-terrain.ts",
      "type": "registry:lib"
    },
    {
      "path": "src/registry/summit-portfolio/summit-portfolio.css",
      "target": "app/summit-portfolio/summit-portfolio.css",
      "type": "registry:file"
    }
  ]
} satisfies RegistryItem;

export const summitPortfolioCatalogItem = {
  component: summitPortfolio,
  "addedAt": "2026-12-12",
  "keywords": [
    "page",
    "portfolio",
    "mountain",
    "particles",
    "point cloud",
    "landing",
    "WebGL"
  ],
  "seoDescription": "A single portfolio landing screen with a point-cloud mountain, camera ascent, three visual variants, keyboard controls and reduced motion.",
  "attribution": {
    "name": "maanuhsea",
    "url": "https://x.com/maanuhsea",
    "source": "https://x.com/maanuhsea/status/2131501719515480475"
  },
  "media": {
    "thumbnail": {
      "src": "/media/summit-portfolio.jpg",
      "alt": "maynkudu's portfolio headline over a blue point-cloud mountain.",
      "width": 720,
      "height": 540,
      "type": "image/jpeg"
    },
    "video": {
      "src": "/media/summit-portfolio.mp4",
      "width": 720,
      "height": 540,
      "type": "video/mp4",
      "duration": 5.5
    }
  }
} satisfies CatalogItem;
