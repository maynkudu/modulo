import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: process.env.MODULO_DIST_DIR ?? ".next",
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  outputFileTracingIncludes: {
    "/r/*": ["./.private-registry/*.json"],
  },
  async headers() {
    return [{
      source: "/artwork/porsche-gt3rs.glb",
      headers: [{ key: "Access-Control-Allow-Origin", value: "*" }, { key: "Content-Type", value: "model/gltf-binary" }],
    }, ...[
      "low-season-bottle.glb", "low-season-glass.glb", "low-season-label.png",
      "cayley-interior-1k.hdr", "cellar-backdrop.svg",
    ].map(file => ({
      source: `/artwork/${file}`,
      headers: [{ key: "Access-Control-Allow-Origin", value: "*" }],
    })), {
      source: "/r/:path*",
      headers: [{ key: "X-Robots-Tag", value: "noindex" }],
    }];
  },
  async redirects() {
    return [
      { source: "/components/2048", destination: "/pages/2048", permanent: true },
      { source: "/components/liquid-input", destination: "/components/aftertype", permanent: true },
      { source: "/view/liquid-input", destination: "/view/aftertype", permanent: true },
      { source: "/pages/sprite-racer", destination: "/pages/switchback", permanent: true },
      { source: "/play/sprite-racer", destination: "/play/switchback", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "globals.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
