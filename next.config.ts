import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  distDir: process.env.MODULO_DIST_DIR ?? ".next",
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  outputFileTracingIncludes: {
    "/r/*": ["./.private-registry/*.json"],
  },
  async headers() {
    return [{
      source: "/artwork/:model(porsche-gt3rs|bmw-m5-competition-green|bmw-m5-competition-black|proving-ground-m5-hd|nissan-gtr-r35).glb",
      headers: [{ key: "Access-Control-Allow-Origin", value: "*" }, { key: "Content-Type", value: "model/gltf-binary" }],
    }, {
      source: "/r/:path*",
      headers: [{ key: "X-Robots-Tag", value: "noindex" }],
    }];
  },
  async redirects() {
    return [
      { source: "/renders/nissan-gtr-r35", destination: "/renders/building-a-car", permanent: true },
      { source: "/view/nissan-gtr-r35", destination: "/view/building-a-car", permanent: true },
      { source: "/components/2048", destination: "/pages/2048", permanent: true },
      { source: "/components/liquid-input", destination: "/components/aftertype", permanent: true },
      { source: "/view/liquid-input", destination: "/view/aftertype", permanent: true },
      { source: "/components/liquid-cluster", destination: "/components/apple-liquid-cluster", permanent: true },
      { source: "/view/liquid-cluster", destination: "/view/apple-liquid-cluster", permanent: true },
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
