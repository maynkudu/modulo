import type { RegistryItem } from "shadcn/schema";

export const morphingReplyBar = {
  "name": "morphing-reply-bar" as const,
  "type": "registry:component",
  "title": "Morphing reply bar",
  "description": "A compact action bar that expands into a reply field.",
  "dependencies": ["runeicons-react@^0.1.1"],
  "registryDependencies": [],
  "files": [
    {
      "path": "src/registry/morphing-reply-bar/CREDITS.md",
      "target": "components/morphing-reply-bar/CREDITS.md",
      "type": "registry:file"
    },
    {
      "path": "src/registry/morphing-reply-bar/ReferenceReplyBar.tsx",
      "target": "components/morphing-reply-bar/ReferenceReplyBar.tsx",
      "type": "registry:component"
    },
    {
      "path": "src/registry/morphing-reply-bar/reference-icons.tsx",
      "target": "components/morphing-reply-bar/reference-icons.tsx",
      "type": "registry:component"
    },
    {
      "path": "src/registry/morphing-reply-bar/reference-reply-bar.module.css",
      "target": "components/morphing-reply-bar/reference-reply-bar.module.css",
      "type": "registry:file"
    }
  ]
} satisfies RegistryItem;

export const pullToSearch = {
  "name": "pull-to-search" as const,
  "type": "registry:component",
  "title": "Pull to search",
  "description": "Pull down to expand a search field over a filterable catalog.",
  "dependencies": [
    "runeicons-react@^0.1.1"
  ],
  "registryDependencies": [],
  "files": [
    {
      "path": "src/registry/pull-to-search/CREDITS.md",
      "target": "components/pull-to-search/CREDITS.md",
      "type": "registry:file"
    },
    {
      "path": "src/registry/pull-to-search/PullToSearch.tsx",
      "target": "components/pull-to-search/PullToSearch.tsx",
      "type": "registry:component"
    },
    {
      "path": "src/registry/pull-to-search/pull-to-search.module.css",
      "target": "components/pull-to-search/pull-to-search.module.css",
      "type": "registry:file"
    }
  ]
} satisfies RegistryItem;

export const particleReveal = {
  "name": "particle-reveal" as const,
  "type": "registry:component",
  "title": "Particle reveal",
  "description": "Falling particles build an image before resolving into the photograph.",
  "dependencies": [],
  "registryDependencies": [],
  "files": [
    {
      "path": "src/registry/particle-reveal/CREDITS.md",
      "target": "components/particle-reveal/CREDITS.md",
      "type": "registry:file"
    },
    {
      "path": "src/registry/particle-reveal/ParticleReveal.tsx",
      "target": "components/particle-reveal/ParticleReveal.tsx",
      "type": "registry:component"
    },
    {
      "path": "src/registry/particle-reveal/player-document.ts",
      "target": "components/particle-reveal/player-document.ts",
      "type": "registry:lib"
    },
    {
      "path": "src/registry/particle-reveal/player.css",
      "target": "components/particle-reveal/player.css",
      "type": "registry:file"
    },
    {
      "path": "src/registry/particle-reveal/player.jsx",
      "target": "components/particle-reveal/player.jsx",
      "type": "registry:component"
    },
    {
      "path": "src/registry/particle-reveal/recovered/control-classes.mjs",
      "target": "components/particle-reveal/recovered/control-classes.mjs",
      "type": "registry:lib"
    },
    {
      "path": "src/registry/particle-reveal/recovered/controls.mjs",
      "target": "components/particle-reveal/recovered/controls.mjs",
      "type": "registry:lib"
    },
    {
      "path": "src/registry/particle-reveal/recovered/particle.mjs",
      "target": "components/particle-reveal/recovered/particle.mjs",
      "type": "registry:lib"
    },
    {
      "path": "src/registry/particle-reveal/recovered/runtime.mjs",
      "target": "components/particle-reveal/recovered/runtime.mjs",
      "type": "registry:lib"
    },
    {
      "path": "src/registry/particle-reveal/recovered/settings.mjs",
      "target": "components/particle-reveal/recovered/settings.mjs",
      "type": "registry:lib"
    },
    {
      "path": "src/registry/particle-reveal/recovered/store.mjs",
      "target": "components/particle-reveal/recovered/store.mjs",
      "type": "registry:lib"
    },
    {
      "path": "src/registry/particle-reveal/recovered/three.mjs",
      "target": "components/particle-reveal/recovered/three.mjs",
      "type": "registry:lib"
    }
  ]
} satisfies RegistryItem;

export const rippleTransition = {
  "name": "ripple-transition" as const,
  "type": "registry:component",
  "title": "Ripple transition",
  "description": "Change photos through a ripple that starts where you press.",
  "dependencies": [],
  "registryDependencies": [],
  "files": [
    {
      "path": "src/registry/ripple-transition/CREDITS.md",
      "target": "components/ripple-transition/CREDITS.md",
      "type": "registry:file"
    },
    {
      "path": "src/registry/ripple-transition/images.ts",
      "target": "components/ripple-transition/images.ts",
      "type": "registry:lib"
    },
    {
      "path": "src/registry/ripple-transition/kitesmotion-ripple-preview.module.css",
      "target": "components/ripple-transition/kitesmotion-ripple-preview.module.css",
      "type": "registry:file"
    },
    {
      "path": "src/registry/ripple-transition/kitesmotion-ripple-preview.tsx",
      "target": "components/ripple-transition/kitesmotion-ripple-preview.tsx",
      "type": "registry:component"
    },
    {
      "path": "src/registry/ripple-transition/ripple-renderer.ts",
      "target": "components/ripple-transition/ripple-renderer.ts",
      "type": "registry:lib"
    },
    {
      "path": "src/registry/ripple-transition/ripple-sequence.ts",
      "target": "components/ripple-transition/ripple-sequence.ts",
      "type": "registry:lib"
    },
    {
      "path": "src/registry/ripple-transition/ripple-shaders.ts",
      "target": "components/ripple-transition/ripple-shaders.ts",
      "type": "registry:lib"
    }
  ]
} satisfies RegistryItem;

export const pullThemeChanger = {
  "name": "pull-theme-changer" as const,
  "type": "registry:component",
  "title": "Pull theme changer",
  "description": "A spring cord cycles through Night, Dawn, Day and Dusk.",
  "dependencies": [],
  "registryDependencies": [],
  "files": [
    {
      "path": "src/registry/pull-theme-changer/CREDITS.md",
      "target": "components/pull-theme-changer/CREDITS.md",
      "type": "registry:file"
    },
    {
      "path": "src/registry/pull-theme-changer/SeanRevised.tsx",
      "target": "components/pull-theme-changer/SeanRevised.tsx",
      "type": "registry:component"
    },
    {
      "path": "src/registry/pull-theme-changer/baseline-dots.json",
      "target": "components/pull-theme-changer/baseline-dots.json",
      "type": "registry:file"
    },
    {
      "path": "src/registry/pull-theme-changer/control-dots.json",
      "target": "components/pull-theme-changer/control-dots.json",
      "type": "registry:file"
    },
    {
      "path": "src/registry/pull-theme-changer/sean-revised.module.css",
      "target": "components/pull-theme-changer/sean-revised.module.css",
      "type": "registry:file"
    }
  ]
} satisfies RegistryItem;
