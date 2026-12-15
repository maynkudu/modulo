import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["src/registry/isometric-builds/verify-terrain.cjs"],
    rules: {
      "@typescript-eslint/no-require-imports": [
        "error",
        { allow: ["^node:fs$", "^node:vm$"] },
      ],
    },
  },
  {
    files: ["src/registry/**/examples/*.tsx", "src/registry/nilkamal/*.tsx"],
    rules: {
      "@next/next/no-img-element": "off",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    ".next-liquid-animations/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    ".plannotator/**",
    ".private-registry/**",
    // Recovered browser modules and their generated player retain upstream code.
    "src/registry/particle-reveal/recovered/**",
    "src/registry/particle-reveal/player.jsx",
    "src/registry/particle-reveal/player-document.ts",
    "reference/**",
  ]),
]);

export default eslintConfig;
