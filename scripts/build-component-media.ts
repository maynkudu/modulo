import { execFileSync } from "node:child_process";
import { copyFile, mkdir, readFile, rename, rm, stat, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { basename, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { allCatalogItems as catalogItems } from "../src/lib/catalog";

import { verifyComponentMedia } from "./verify-component-media";
import { componentMediaPolicy, verifyMediaMetadata } from "./component-media-policy";
import { createPondMediaDocument } from "./pond-media-preview";
import { createSolasTFMediaDocument } from "./solas-tf-media";

const { fps, maxVideoBytes, targetVideoBytes } = componentMediaPolicy;

const root = fileURLToPath(new URL("../", import.meta.url));
const args = process.argv.slice(2);
let dryRun = false;
let encodeOnly = false;
let selectedComponent: string | undefined;
let outputDirectory: string | undefined;
for (let index = 0; index < args.length; index++) {
  const argument = args[index];
  if (argument === "--dry-run") dryRun = true;
  else if (argument === "--encode-only") encodeOnly = true;
  else if (argument === "--component") {
    selectedComponent = args[++index];
    if (!selectedComponent || selectedComponent.startsWith("--")) throw new Error("--component requires a name.");
  }
  else if (argument === "--output-dir") {
    const directory = args[++index];
    if (!directory || directory.startsWith("--")) throw new Error("--output-dir requires a directory.");
    outputDirectory = resolve(root, directory);
  } else throw new Error(`Unknown media build argument: ${argument}`);
}

if (dryRun && encodeOnly) throw new Error("--dry-run and --encode-only cannot be combined.");

const specifications = [
  { name: "pocket", flow: "pocket-player-next-return", pause: 6000, seek: 1, thumbnailSeek: .2, movePointer: false },
  { name: "xernia", flow: "xernia-veil-detail-return", pause: 6000, seek: 1, thumbnailSeek: .1, movePointer: false },
  { name: "episode", flow: "episode-fan-index-return", pause: 6000, seek: 1, thumbnailSeek: .1, movePointer: false },
  { name: "dithered-glow-transition", flow: "dithered-glow-reveal-return", pause: 5800, seek: 0, thumbnailSeek: .94, movePointer: false },
  { name: "floating-action-dock", flow: "dock-discover-create-return", pause: 6000, seek: 1, thumbnailSeek: 0, movePointer: false },
  { name: "motion-controls", flow: "controls-drop-roll-return", pause: 5000, seek: 0, thumbnailSeek: 0, movePointer: false },
  { name: "forma-visualizer", flow: "forma-pulse-drift-bloom", pause: 5250, seek: 0, thumbnailSeek: .4, movePointer: false },
  { name: "solas-tf", flow: "solas-tf-rhythm", pause: 5000, seek: 0, thumbnailSeek: 1.15, movePointer: false },
  { name: "refractive-edge-carousel", flow: "refractive-carousel-next-return", pause: 5000, seek: 0, thumbnailSeek: 1.8, movePointer: false },
  { name: "ink-bleed", flow: "ink-bleed-spread-return", pause: 5000, seek: 0, thumbnailSeek: 2.4, movePointer: false },
  { name: "summit-portfolio", flow: "summit-portfolio-ascent", pause: 5500, seek: 0, thumbnailSeek: 5.2, movePointer: false },
  { name: "isometric-builds", flow: "isometric-builds-watermill-idle", pause: 5750, seek: 0, thumbnailSeek: 1.5, movePointer: false },
  { name: "dithered-slider", flow: "dithered-slider-day-night-return", pause: 6000, seek: 0, thumbnailSeek: 2.6, movePointer: false },
  { name: "leaf-light", flow: "leaf-light-canopy-sway", pause: 5500, seek: 0, thumbnailSeek: 1.5, movePointer: false },
  { name: "scenery-footer", flow: "scenery-footer-pointer-dither", pause: 5750, seek: 0, thumbnailSeek: 1.5, movePointer: false },
  { name: "morphing-reply-bar", flow: "morphing-reply-bar-interaction", pause: 5500, seek: 0, thumbnailSeek: 1.2, movePointer: false },
  { name: "pull-to-search", flow: "pull-to-search-interaction", pause: 5500, seek: 0, thumbnailSeek: 1.2, movePointer: false },
  { name: "particle-reveal", flow: "particle-reveal-interaction", pause: 5500, seek: 0, thumbnailSeek: 1.3, movePointer: false },
  { name: "ripple-transition", flow: "ripple-transition-interaction", pause: 5500, seek: 0, thumbnailSeek: 1.2, movePointer: false },
  { name: "pull-theme-changer", flow: "pull-theme-changer-interaction", pause: 5500, seek: 0, thumbnailSeek: 1.2, movePointer: false },

  { name: "gemini-image-preloader", flow: "gemini-rgb-loading-loop", pause: 5500, seek: 0, thumbnailSeek: 1.25, movePointer: false },
  { name: "cloudcoil", flow: "cloudcoil-three-lanterns", pause: 6250, seek: 0, thumbnailSeek: .85, movePointer: false },
  { name: "pond", flow: "pond-fish-wakes", pause: 6500, seek: 1, thumbnailSeek: 1.8, movePointer: false },
  { name: "circe", flow: "circe-eye-moon-wine", pause: 5400, seek: 0, thumbnailSeek: 1.75, movePointer: false },
  { name: "cd-collection", flow: "cd-collection-layouts-and-lid", pause: 6000, seek: 0, thumbnailSeek: 4.9, movePointer: false },
  { name: "dot-orb", flow: "dot-orb-pointer-ripples", pause: 6500, seek: 0, thumbnailSeek: 2, movePointer: false },
  { name: "image-mosaic", flow: "image-mosaic-metallic-sweep", pause: 7000, seek: .1, thumbnailSeek: 1.5, movePointer: false },
  { name: "porsche-gt3rs", flow: "porsche-gt3rs-orbit", pause: 4500, seek: .1, thumbnailSeek: .2, movePointer: false },
  { name: "thermal-image", flow: "thermal-image-model-orbit", pause: 6500, seek: .1, thumbnailSeek: 2.5, movePointer: false },
  { name: "cube-archive", flow: "cube-archive-case-return", pause: 1800, seek: 0, thumbnailSeek: 2, movePointer: false },
  { name: "halftone", flow: "halftone-hover-trail", pause: 7000, seek: .1, thumbnailSeek: 2, movePointer: false },
  { name: "liquid-gold", flow: "liquid-gold-reference-loop", pause: 5750, seek: 0, thumbnailSeek: .48, movePointer: false },
  { name: "portrait-wave", flow: "portrait-wave-loop", pause: 6500, seek: .5, thumbnailSeek: 0, movePointer: false },
  { name: "eyespice", flow: "eyespice-gaze-close-retreat", pause: 4500, seek: .1, thumbnailSeek: 0, movePointer: false },
  { name: "brick-noise", flow: "brick-noise-loop", pause: 6500, seek: .1, thumbnailSeek: 0, movePointer: false },
  { name: "sprite-racer", flow: "switchback-driving", pause: 11500, seek: 4, thumbnailSeek: 2, movePointer: false },
  { name: "multi-step-download", flow: "download-complete", pause: 6500, seek: .1, thumbnailSeek: 1.5, movePointer: false },
  { name: "inline-download", flow: "inline-download-run", pause: 6600, seek: .2, thumbnailSeek: 1.7, movePointer: false },
  { name: "state-buttons", flow: "state-buttons-thinking", pause: 6500, seek: .1, thumbnailSeek: 2, movePointer: false },
  { name: "particle-feature-cards", flow: "particle-feature-cards-hover", pause: 5000, seek: 0, thumbnailSeek: 1.25, movePointer: false },
  { name: "thinking-state", flow: "thinking-state-completion", pause: 6000, seek: 0, thumbnailSeek: 4.7, movePointer: false },
  { name: "liquid-text-reveal", flow: "liquid-text-sharpen", pause: 6500, seek: 0, thumbnailSeek: .5, movePointer: false },
  { name: "liquid-animations", flow: "liquid-account-retarget", pause: 8000, seek: .1, thumbnailSeek: 2, movePointer: false },
  { name: "overlay-navigation", flow: "overlay-navigation-open", pause: 8000, seek: 1.6, movePointer: false },
  { name: "logo-refraction", flow: "logo-refraction-sweep", pause: 12000, seek: .5, movePointer: false },
  { name: "2048", flow: "2048-merges", pause: 8000, seek: .4, movePointer: false },
  { name: "harmonium", flow: "harmonium-midi-lesson", pause: 5000, seek: 0, thumbnailSeek: 1.5, movePointer: false },
  { name: "textured-glass", flow: "textured-glass-light", pause: 6500, seek: 1, movePointer: false },
  { name: "diwali-26", flow: "diwali-skyshots", pause: 6500, seek: .75, movePointer: false },
  { name: "root-infection", flow: "root-growth", pause: 5000, seek: 0, thumbnailSeek: 100 / fps, movePointer: false },
  { name: "nilkamal", flow: "lotus-rain", pause: 8000, seek: 2, movePointer: false },
  { name: "interactive-art", flow: "garden-growth", pause: 8000, seek: 2, movePointer: false },
  { name: "fallowlight", flow: "fallowlight-whistle-return", pause: 5000, seek: 0, thumbnailSeek: .2, movePointer: false },
  { name: "liquid-glass", flow: "liquid-glass-corner-refraction", pause: 4000, seek: 0, thumbnailSeek: 2, movePointer: false },
  { name: "liquid-input", flow: "liquid-input-fluid-type-erase", pause: 6000, seek: 0, thumbnailSeek: 2.7, movePointer: false },
  { name: "liquid-datepicker", flow: "liquid-datepicker-bubble-and-fluid", pause: 10000, seek: 0, thumbnailSeek: 1.2, movePointer: false },
  { name: "range-brush", flow: "range-brush-two-axis-brush", pause: 5000, seek: 0, thumbnailSeek: 2.3, movePointer: false },
  { name: "low-season", flow: "low-season-records-cellar-return", pause: 6500, seek: 0, thumbnailSeek: 2.5, movePointer: false },
];
const selectedNames = selectedComponent?.split(",");
const referenceOnly = selectedNames?.every(name => ["refractive-edge-carousel", "ink-bleed", "summit-portfolio"].includes(name)) ?? false;
const unknownNames = selectedNames?.filter(name => !catalogItems.some(entry => entry.component.name === name));
if (unknownNames?.length) throw new Error(`Unknown component: ${unknownNames.join(", ")}`);
const selectedItems = selectedNames ? catalogItems.filter(entry => selectedNames.includes(entry.component.name)) : catalogItems;
if (!selectedItems.length) throw new Error(`Unknown component: ${selectedComponent}`);
const captures = selectedItems.map((entry) => {
  const specification = specifications.find(({ name }) => name === entry.component.name);
  if (!specification) throw new Error(`Add a media capture for ${entry.component.name}.`);
  return { entry, specification };
});
const isStore = (name: string) => name === "xernia" || name === "episode";
const stores = captures.filter(({ entry }) => isStore(entry.component.name));
const ambient = new Set(["circe", "porsche-gt3rs", "dot-orb", "image-mosaic", "thermal-image", "halftone", "portrait-wave", "eyespice", "brick-noise", "sprite-racer", "logo-refraction", "textured-glass", "diwali-26", "nilkamal", "interactive-art"]);
ambient.add("pond");
ambient.add("cloudcoil");
ambient.add("forma-visualizer");
ambient.add("particle-feature-cards");
ambient.add("gemini-image-preloader");
ambient.add("scenery-footer");
ambient.add("isometric-builds");
ambient.add("fallowlight");
ambient.add("low-season");
for (const { entry } of captures) verifyMediaMetadata(entry);

const workspace = resolve(root, process.env.MODULO_MEDIA_WORKSPACE ?? resolve(homedir(), ".webreel/modulo-component-media"));
const bundle = resolve(workspace, "bundle");
const ffmpeg = process.env.FFMPEG_PATH ?? "ffmpeg";
const ffprobe = process.env.FFPROBE_PATH ?? "ffprobe";
await mkdir(workspace, { recursive: true });
const previewPath = resolve(workspace, "capture.html");
const pocketPreviewPath = resolve(workspace, "pocket.html");
const storePreviewPath = resolve(workspace, "stores.html");
const cloudcoilPreviewPath = resolve(workspace, "cloudcoil.html");
const pondPreviewPath = resolve(workspace, "pond.html");
const isometricPreviewPath = resolve(workspace, "isometric-builds.html");
const configPath = resolve(workspace, "webreel.config.json");
if (!encodeOnly) {
  if (captures.some(({ entry }) => entry.component.name === "pocket")) {
    execFileSync("bun", ["build", "scripts/pocket-media-entry.tsx", "--external=/pocket-assets/*", "--target=browser", "--format=esm", "--production", "--outdir=" + bundle], { cwd: root });
    const assets: Record<string, string> = JSON.parse(await readFile(resolve(root, "src/registry/pocket/art/assets.json"), "utf8"));
    const directory = resolve(workspace, "pocket-assets");
    await mkdir(directory, { recursive: true });
    for (const [name, data] of Object.entries(assets)) {
      if (!/^[\w-]+\.(webp|png|svg|woff2)$/.test(name)) throw new Error("Invalid Pocket asset");
      await writeFile(resolve(directory, name), Buffer.from(data, "base64"));
    }
    const js = await readFile(resolve(bundle, "pocket-media-entry.js"), "utf8");
    const css = await readFile(resolve(bundle, "pocket-media-entry.css"), "utf8");
    const clock = await readFile(resolve(root, "scripts/media-capture-clock.js"), "utf8");
    await writeFile(pocketPreviewPath, `<!doctype html><meta charset="utf-8"><style>${css.replaceAll("/pocket-assets/", "./pocket-assets/")}body{overflow:hidden}.pocket .hero .papers{top:60%;width:12vw}.pocket .hero .intro{bottom:3svh}</style><body><div id="root"></div><script>${clock}</script><script type="module">${js.replaceAll("/pocket-assets/", "./pocket-assets/").replaceAll("</script", "<\\/script")}</script></body>`);
  }
  if (stores.length) {
    execFileSync("bun", ["build", "scripts/store-media-entry.tsx", "--target=browser", "--format=esm", "--production", "--outdir=" + bundle], { cwd: root, stdio: "inherit" });
    const javascript = await readFile(resolve(bundle, "store-media-entry.js"), "utf8");
    const css = await readFile(resolve(bundle, "store-media-entry.css"), "utf8");
    const clock = await readFile(resolve(root, "scripts/media-capture-clock.js"), "utf8");
    for (const { entry: { component } } of stores) {
      const photos: Record<string, string> = JSON.parse(await readFile(resolve(root, "src/registry", component.name, "art/photos.json"), "utf8"));
      const directory = resolve(workspace, component.name);
      await mkdir(directory, { recursive: true });
      for (const [name, data] of Object.entries(photos)) {
        if (!/^[a-z0-9-]+\.webp$/.test(name)) throw new Error("Invalid store photo name.");
        await writeFile(resolve(directory, name), Buffer.from(data, "base64"));
      }
    }
    await writeFile(storePreviewPath, '<!doctype html><html lang="en"><meta charset="utf-8"><title>Store preview</title><style>html{scrollbar-width:none}' + css + '</style><body><div id="root"></div><script>' + clock + '</script><script type="module">' + javascript.replaceAll("</script", "<\\/script") + '</script></body></html>');
  }
  if (captures.some(({ entry }) => entry.component.name === "cloudcoil")) {
    execFileSync("bun", ["build", "scripts/cloudcoil-media-entry.tsx", "--target=browser", "--format=esm", "--production", `--outdir=${bundle}`], { cwd: root, stdio: "inherit" });
    const javascript = await readFile(resolve(bundle, "cloudcoil-media-entry.js"), "utf8");
    const css = await readFile(resolve(bundle, "cloudcoil-media-entry.css"), "utf8");
    const clock = await readFile(resolve(root, "scripts/media-capture-clock.js"), "utf8");
    await writeFile(cloudcoilPreviewPath, `<!doctype html><html lang="en"><meta charset="utf-8"><title>Cloudcoil capture</title><style>html,body,#root,.cloudcoil-media{margin:0;width:100%;height:100%;overflow:hidden}${css}.cloudcoil-media .cloudcoil[data-embed] .cloudcoil-inner{width:100%;padding:0}.cloudcoil-media .under{display:none}</style><body><div id="root"></div><script>${clock}</script><script type="module">${javascript.replaceAll("</script", "<\\/script")}</script></body></html>`);
  }
  if (selectedComponent === "solas-tf") {
    const clock = await readFile(resolve(root, "scripts/media-capture-clock.js"), "utf8");
    const fontCss = await readFile(resolve(root, "src/registry/solas-tf/web/solas-tf.css"), "utf8");
    await writeFile(previewPath, createSolasTFMediaDocument(clock, fontCss));
  }
  if (referenceOnly) {
    execFileSync("bun", ["build", "scripts/reference-modules-media-entry.tsx", "--target=browser", "--format=esm", "--production", `--outdir=${bundle}`], { cwd: root, stdio: "inherit" });
    let javascript = await readFile(resolve(bundle, "reference-modules-media-entry.js"), "utf8");
    const css = await readFile(resolve(bundle, "reference-modules-media-entry.css"), "utf8");
    const clock = await readFile(resolve(root, "scripts/media-capture-clock.js"), "utf8");
    for (const [token, filename, mime] of [
      ["__CUBE_ARCHIVE_ARCHIVE_02__", "archive-02.avif", "image/avif"],
      ["__CUBE_ARCHIVE_ARCHIVE_01__", "archive-01.avif", "image/avif"],
      ["__CUBE_ARCHIVE_INDIA_PORTRAIT__", "india-portrait.avif", "image/avif"],
      ["__CUBE_ARCHIVE_KITSE_POSTER__", "kitse-poster.jpg", "image/jpeg"],
    ]) {
      const bytes = await readFile(resolve(root, "public/artwork/cube-archive", filename));
      javascript = javascript.replaceAll(token, `data:${mime};base64,${bytes.toString("base64")}`);
    }
    await writeFile(previewPath, '<!doctype html><html lang="en"><meta charset="utf-8"><title>Modulo reference modules capture</title><style>html,body,#root{margin:0;width:100%;height:100%;overflow:hidden}.reference-capture-scene{width:100%!important;height:100%!important;min-height:0!important;aspect-ratio:auto!important}' + css + '</style><body><div id="root"></div><script>' + clock + '</script><script type="module">' + javascript.replaceAll("</script", "<" + String.fromCharCode(92) + "/script") + '</script></body></html>');
  }

  if (captures.some(({ entry }) => entry.component.name === "isometric-builds")) {
    const { createIsometricBuildsMediaDocument } = await import("./isometric-builds-media");
    const clock = await readFile(resolve(root, "scripts/media-capture-clock.js"), "utf8");
    await writeFile(isometricPreviewPath, createIsometricBuildsMediaDocument(clock));
  }
  if (captures.some(({ entry }) => entry.component.name === "pond")) {
    const captureClock = await readFile(resolve(root, "scripts/media-capture-clock.js"), "utf8");
    await writeFile(pondPreviewPath, createPondMediaDocument(captureClock));
  }
  if (selectedComponent === "leaf-light") {
    execFileSync("bun", ["build", "scripts/leaf-light-media-entry.tsx", "--target=browser", "--format=esm", "--production", `--outdir=${bundle}`], { cwd: root, stdio: "inherit" });
    const javascript = await readFile(resolve(bundle, "leaf-light-media-entry.js"), "utf8");
    const clock = await readFile(resolve(root, "scripts/media-capture-clock.js"), "utf8");
    await writeFile(previewPath, "<!doctype html><html lang='en'><meta charset='utf-8'><title>Leaf light capture</title><style>html,body,#root{margin:0;width:100%;height:100%;overflow:hidden}</style><body><div id='root'></div><script>" + clock + "</script><script type='module'>" + javascript.replaceAll("</script", "<\\/script") + "</script></body></html>");
  }
  if (selectedComponent === "dithered-slider") {
    execFileSync("bun", ["build", "scripts/dithered-slider-media-entry.tsx", "--target=browser", "--format=esm", "--production", `--outdir=${bundle}`], { cwd: root, stdio: "inherit" });
    const javascript = await readFile(resolve(bundle, "dithered-slider-media-entry.js"), "utf8");
    const css = await readFile(resolve(bundle, "dithered-slider-media-entry.css"), "utf8");
    const clock = await readFile(resolve(root, "scripts/media-capture-clock.js"), "utf8");
    const font = await readFile(resolve(root, "src/app/fonts/StackSansNotch-latin.woff2"));
    const safeScript = javascript.replaceAll("</script", "<\\/script");
    await writeFile(previewPath, `<!doctype html><html lang="en"><meta charset="utf-8"><title>Dithered slider capture</title><style>@font-face{font-family:Stack;src:url(data:font/woff2;base64,${font.toString("base64")});font-weight:200 700}html,body,#root{margin:0;width:100%;height:100%;overflow:hidden;--font-stack-notch:Stack;background:#f3e3c5}${css}</style><body><div id="root"></div><script>${clock}</script><script type="module">${safeScript}</script></body></html>`);
  }
  if (selectedComponent !== "pocket" && stores.length !== captures.length && !referenceOnly && selectedComponent !== "cloudcoil" && selectedComponent !== "solas-tf" && selectedComponent !== "pond" && selectedComponent !== "leaf-light" && selectedComponent !== "dithered-slider" && selectedComponent !== "isometric-builds") {
  execFileSync("bun", ["build", "scripts/component-media-preview.tsx", "--target=browser", "--format=esm", "--production", `--outdir=${bundle}`], {
    cwd: root, stdio: "inherit",
  });
  const [javascript, css, font, sansFont, geistFont, glassDisplayFont, glassSerifFont, glassImage, glassDepth, logoImage, portraitA, portraitB, mosaicImage, thermalModel] = await Promise.all([
    readFile(resolve(bundle, "component-media-preview.js"), "utf8"),
    readFile(resolve(bundle, "component-media-preview.css"), "utf8"),
    readFile(resolve(root, "node_modules/geist/dist/fonts/geist-mono/GeistMono-Regular.woff2")),
    readFile(resolve(root, "src/app/fonts/InterVariable.woff2")),
    readFile(resolve(root, "node_modules/geist/dist/fonts/geist-sans/Geist-Regular.woff2")),
    readFile(resolve(root, "src/app/fonts/StackSansNotch-latin.woff2")),
    readFile(resolve(root, "src/app/fonts/RoxboroughCF-Regular.woff2")),
    readFile(resolve(root, "public/artwork/stay.jpeg")),
    readFile(resolve(root, "public/artwork/stay-depth.png")),
    readFile(resolve(root, "public/artwork/maynkudu-warehouse.png")),
    readFile(resolve(root, "public/artwork/portrait-wave/christopher-campbell.jpg")),
    readFile(resolve(root, "public/artwork/portrait-wave/michael-dam.jpg")),
    readFile(resolve(root, "public/artwork/image-mosaic.jpg")),
    readFile(resolve(root, "public/artwork/porsche-gt3rs.glb")),
  ]);
  const cubeArchiveCaptureAssets = [
    ["__CUBE_ARCHIVE_INDIA_MAIN__", "india-main.avif", "image/avif"],
    ["__CUBE_ARCHIVE_INDIA_PORTRAIT__", "india-portrait.avif", "image/avif"],
    ["__CUBE_ARCHIVE_INDIA_CROWD__", "india-crowd.avif", "image/avif"],
    ["__CUBE_ARCHIVE_SAIGON_MAIN__", "saigon-main.avif", "image/avif"],
    ["__CUBE_ARCHIVE_SAIGON_STREET__", "saigon-street.avif", "image/avif"],
    ["__CUBE_ARCHIVE_SAIGON_DARKROOM__", "saigon-darkroom.avif", "image/avif"],
    ["__CUBE_ARCHIVE_ARCHIVE_01__", "archive-01.avif", "image/avif"],
    ["__CUBE_ARCHIVE_ARCHIVE_02__", "archive-02.avif", "image/avif"],
    ["__CUBE_ARCHIVE_KITSE_POSTER__", "kitse-poster.jpg", "image/jpeg"],
    ["__CUBE_ARCHIVE_KITSE_FRAME_02__", "kitse-frame-02.jpg", "image/jpeg"],
  ] as const;
  const cubeArchiveDataUrls = await Promise.all(cubeArchiveCaptureAssets.map(async ([token, filename, mime]) => ({
    token,
    value: `data:${mime};base64,${(await readFile(resolve(root, "public/artwork/cube-archive", filename))).toString("base64")}`,
  })));
  let captureJavaScript = javascript;
  if (captures.some(({ entry }) => entry.component.name === "low-season")) {
    const lowSeasonAssets = [
      ["__LOW_SEASON_ROOM__", "low-season-room.webp", "image/webp"],
      ["__LOW_SEASON_POSTER__", "cellar-still-refined.webp", "image/webp"],
      ["__LOW_SEASON_LABEL__", "low-season-label.png", "image/png"],
      ["__LOW_SEASON_BACKDROP__", "cellar-backdrop.svg", "image/svg+xml"],
      ["__LOW_SEASON_HDR__", "cayley-interior-1k.hdr", "application/octet-stream"],
      ["__LOW_SEASON_BOTTLE__", "low-season-bottle.glb", "model/gltf-binary"],
      ["__LOW_SEASON_GLASS__", "low-season-glass.glb", "model/gltf-binary"],
      ["__LOW_SEASON_COVER_RAIN__", "cover-after-rain.svg", "image/svg+xml"],
      ["__LOW_SEASON_COVER_CLOSER__", "cover-a-little-closer.svg", "image/svg+xml"],
      ["__LOW_SEASON_COVER_HOME__", "cover-long-way-home.svg", "image/svg+xml"],
    ] as const;
    for (const [token, filename, mime] of lowSeasonAssets) {
      const bytes = await readFile(resolve(root, "public/artwork", filename));
      captureJavaScript = captureJavaScript.replaceAll(token, `data:${mime};base64,${bytes.toString("base64")}`);
    }
  }
  if (!selectedNames || selectedNames.includes("cd-collection")) {
    const albumAssets = [
      ["__CD_COLLECTION_COVER_0__", "pablo-honey-cover.jpg"],
      ["__CD_COLLECTION_DISC_0__", "pablo-honey-disc.jpg"],
      ["__CD_COLLECTION_COVER_1__", "the-bends-cover.jpg"],
      ["__CD_COLLECTION_COVER_2__", "ok-computer-cover.jpg"],
      ["__CD_COLLECTION_DISC_2__", "ok-computer-disc.jpg"],
      ["__CD_COLLECTION_COVER_3__", "kid-a-cover.jpg"],
      ["__CD_COLLECTION_DISC_3__", "kid-a-disc.jpg"],
      ["__CD_COLLECTION_COVER_4__", "amnesiac-cover.jpg"],
      ["__CD_COLLECTION_COVER_5__", "hail-to-the-thief-cover.jpg"],
      ["__CD_COLLECTION_DISC_5__", "hail-to-the-thief-disc.jpg"],
      ["__CD_COLLECTION_COVER_6__", "in-rainbows-cover.jpg"],
      ["__CD_COLLECTION_DISC_6__", "in-rainbows-disc.jpg"],
      ["__CD_COLLECTION_COVER_7__", "moon-shaped-pool-cover.jpg"],
    ] as const;
    for (const [token, filename] of albumAssets) {
      const bytes = await readFile(resolve(root, "src/registry/cd-collection/assets", filename));
      captureJavaScript = captureJavaScript.replaceAll(token, `data:image/jpeg;base64,${bytes.toString("base64")}`);
    }
  }
  for (const { token, value } of cubeArchiveDataUrls) captureJavaScript = captureJavaScript.replaceAll(token, value);
  const captureCss = css.replace(/url\(\.\/InterVariable-[^)]+\)/g, `url(data:font/woff2;base64,${sansFont.toString("base64")})`);
  const lowSeasonCaptureCss = captures.some(({ entry }) => entry.component.name === "low-season")
    ? `html:has(.low-season-media),body:has(.low-season-media),#root:has(.low-season-media){height:auto!important;min-height:100%;overflow-x:hidden!important;overflow-y:auto!important}.low-season-media{width:100%;height:auto;min-height:100%;overflow:hidden;background:#f0eadd}.low-season-media .low-season{width:100%;height:auto;min-width:320px}`
    : "";
  const captureClock = await readFile(resolve(root, "scripts/media-capture-clock.js"), "utf8");
  await writeFile(previewPath, `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Modulo component media</title><style>${captureCss}
  @font-face{font-family:GeistMono;src:url(data:font/woff2;base64,${font.toString("base64")}) format("woff2")}
  @font-face{font-family:Inter;src:url(data:font/woff2;base64,${sansFont.toString("base64")}) format("woff2");font-weight:100 900}
  @font-face{font-family:GeistSans;src:url(data:font/woff2;base64,${geistFont.toString("base64")}) format("woff2")}
  @font-face{font-family:GlassDisplay;src:url(data:font/woff2;base64,${glassDisplayFont.toString("base64")}) format("woff2");font-weight:200 700}
  @font-face{font-family:Stack;src:url(data:font/woff2;base64,${glassDisplayFont.toString("base64")}) format("woff2");font-weight:100 900}
  @font-face{font-family:GlassSerif;src:url(data:font/woff2;base64,${glassSerifFont.toString("base64")}) format("woff2")}
  .reference-media{width:100%;height:100%;display:grid;place-items:center;overflow:hidden;font-family:Inter,Arial,sans-serif;background:#090909;color:#eee}
  .reference-media-morphing-reply-bar{background:#f1f1f1;color:#282828;padding:32px}
  .reference-media-pull-theme-changer{background:#05090a}
  .reference-media-ripple-transition{padding:28px;background:#fafafa;color:#182126}.reference-media-ripple-transition>section{grid-template-columns:minmax(0,1.35fr) minmax(220px,.65fr);align-items:center}.reference-media input:focus,.reference-media section:focus{outline:none}
  .reference-media-particle-reveal{background:#000}
  *{box-sizing:border-box}html,body,#root{margin:0;width:100%;height:100%;overflow:hidden;background:#050304;color:#c9bfc1;font-family:GeistMono,monospace}
  .media-scene{width:100%!important;height:100%!important;min-height:0!important;aspect-ratio:auto!important}
  #root>.m5-studio{width:100%;height:100%;border-radius:0}
  .media-scene canvas{width:100%;height:100%}
  .cursor-corruption-media{width:720px;height:378px;display:grid;place-items:center;overflow:hidden;background:#090909;color:#f4f4f2;font:700 90px/.93 Stack,Arial,sans-serif;letter-spacing:-.055em}
  .cursor-corruption-media div{display:grid;justify-items:center}
  .cursor-corruption-media canvas{position:fixed;inset:0}
  .liquid-media{height:100%;padding:32px;box-sizing:border-box;background:#000;color:#e8e8e8;font-family:Inter,sans-serif;--font-sans:Inter,sans-serif;--foreground:#e8e8e8;--background:#000;--muted-foreground:#999}
  .liquid-media .liquid-demo-tabs{display:none}
  .liquid-media .liquid-demo{height:100%}.liquid-media .liquid-demo-stage{height:100%;min-height:0}
  .liquid-text-media{min-height:100%;background:#000;--paper:#000;--background:#000;--ink:#f6efed;--foreground:#f6efed;--font-geist-sans:GeistSans,sans-serif}
  .liquid-text-media>main>header,.liquid-text-media>main>section,.liquid-text-media>main>footer{display:none}
  .liquid-text-media article{padding-block:70px}
  body:has(.liquid-text-media),html:has(.liquid-text-media),#root:has(.liquid-text-media){overflow:visible;background:#000}
  .download-media{position:relative;display:grid;place-items:center;width:100%;height:100%;background:#f1f1f1}
  .eyespice-media{width:100%;height:100%;display:grid;place-items:center;background:#000}.eyespice-media .eyespice{width:88%;height:88%;aspect-ratio:1}.eyespice-rest{position:absolute;left:3%;top:3%;width:2px;height:2px}
  .halftone-media{position:relative;width:100%;height:100%;background:#0a0403}.halftone-start,.halftone-end{position:absolute;width:2px;height:2px;pointer-events:none}.halftone-start{left:15%;top:25%}.halftone-end{left:80%;top:70%}
  .download-media-rest{position:absolute;left:78%;top:75%;width:1px;height:1px;pointer-events:none}
  .inline-download-media{position:relative;display:grid;place-items:center;width:100%;height:100%;background:#050505}
  .inline-download-media>.inline-download{scale:2.4}
  .inline-download-media-rest{position:absolute;left:10%;top:14%;width:1px;height:1px;pointer-events:none}
  .state-buttons-media{width:100%;height:100%;display:grid;place-items:center;background:#080808}
  .state-buttons-media .state-button{gap:22px;padding-inline:30px;border-radius:32px}
  .state-buttons-media .state-button canvas{width:50px;height:50px}
  .state-buttons-media .state-button-label{min-width:155px;font-size:30px;letter-spacing:-.8px}
  .thinking-state-media{width:100%;height:100%;display:grid;place-items:center;overflow:hidden;background:#e9e1cd}
  .particle-feature-cards-media{width:100%;height:100%;display:grid;place-items:center;overflow:hidden;background:#161616}
  .thinking-state-media>.thinking-state{width:540px;max-width:100%}
  .image-mosaic-media{width:100%;height:100%;background:#0b0c0b}
  .image-mosaic-media .image-mosaic__image{border-radius:0}
  .glow-transition-media{width:100%;height:100%;display:grid;grid-template-columns:minmax(0,1fr);place-items:center;padding:0 32px;background:#0c0c0c}
  .thermal-image-media{width:100%;height:100%;background:#070707}
  .thermal-image-media canvas,.thermal-image-media img{width:100%;height:100%;object-fit:contain}
  .cube-archive-media{width:100%;height:100%;background:#fff}
  .cd-collection-media{width:100%;height:100%;min-height:0!important;overflow:hidden;background:#000}
  .cd-collection-media>.cd-collection-media{height:100%;min-height:0!important}
  .harmonium-media{width:100%;height:100%;overflow:hidden;--font-geist-sans:GeistSans,sans-serif}
  .harmonium-media>.harmonium{width:100%;height:100%;min-height:100%;padding:16px;--h-scene-height:170px;--h-key-height:148px}
  .harmonium-media .h-header h1{font-size:20px}
  .harmonium-media .h-workspace{margin:auto;width:100%;padding:6px 0}
  .harmonium-media .h-keyboard-track{min-width:0}
  .harmonium-media .h-console{grid-template-columns:1fr;margin-top:12px;min-height:44px;gap:0}
  .harmonium-media .h-modes{min-width:252px}
  .harmonium-media .h-modes button{padding:8px 16px;font-size:12px}
  .harmonium-media .h-octave,.harmonium-media .h-sound,.harmonium-media .h-playback,.harmonium-media .h-mobile-navigation,.harmonium-media .h-instruction,.harmonium-media .h-message{display:none}
  .liquid-glass-media{width:100%;height:100%;display:grid;place-items:center;background:#e8e8e8}
  .liquid-glass-media .media-scene{width:min(100%,calc(100vh * 20 / 21))!important;height:min(100%,calc(100vw * 21 / 20))!important;max-width:100%;max-height:100%;aspect-ratio:20/21}
  .liquid-input-media{--background:#090909;--surface:#242424;--butter:#f4f4f2;--quiet:#a7a7a4;--radius:2px;--liquid-placeholder:var(--quiet);width:100%;height:100%;display:grid;place-items:center;padding:60px;background:var(--background);color:var(--butter);font-family:GeistSans,sans-serif;color-scheme:dark}
  .liquid-input-media>.modulo-liquid-input{width:100%;max-width:740px;border-radius:var(--radius);background:var(--surface);font-size:52px;letter-spacing:normal}
  .liquid-input-media .liquid-input__native{padding:24px 28px;line-height:1.3}
  .liquid-input-media .liquid-input__surface[data-moving="false"] .liquid-input__caret{animation:none}
  .datepicker-media{display:grid;width:100%;height:100%;place-items:center;overflow:hidden;background:#090909;color:#f4f4f2;font-family:Inter,sans-serif}
  .datepicker-media .ld-viewport{height:100%;min-height:100%;font-size:20px}
  .datepicker-media .ld-root{transform-origin:50% 0;margin-top:97px}
  .range-brush-media{width:100%;height:100%;overflow:hidden;display:grid;place-items:center;background:#090909;--butter:#f4f4f2;--cherry:#090909;--site-body-font:Inter,sans-serif}
  .range-brush-media>main{width:100%;height:100%;max-width:none;min-height:0;padding:24px 40px;justify-content:center}
  .range-brush-media>main>header{margin-bottom:20px}
  .range-brush-media [class*="chartLayout"]{grid-template-rows:minmax(220px,270px) 22px 22px}
  .range-brush-media [class*="metrics"]{margin-top:18px}
  .range-brush-media [class*="instructions"]{margin-top:10px}
  .range-brush-media [class*="rangeSummary"]{margin-bottom:12px}
  .range-brush-media [class*="caseButtons"] button{min-height:30px}
  ${lowSeasonCaptureCss}
  </style></head><body><main id="root"></main><script>${captureClock}</script><script type="module">${captureJavaScript.replaceAll("__TEXTURED_GLASS_IMAGE__", `data:image/jpeg;base64,${glassImage.toString("base64")}`).replaceAll("__TEXTURED_GLASS_DEPTH__", `data:image/png;base64,${glassDepth.toString("base64")}`).replaceAll("__LOGO_REFRACTION_IMAGE__", `data:image/png;base64,${logoImage.toString("base64")}`).replaceAll("__PORTRAIT_WAVE_A__", `data:image/jpeg;base64,${portraitA.toString("base64")}`).replaceAll("__PORTRAIT_WAVE_B__", `data:image/jpeg;base64,${portraitB.toString("base64")}`).replaceAll("__IMAGE_MOSAIC_IMAGE__", `data:image/jpeg;base64,${mosaicImage.toString("base64")}`).replaceAll("__THERMAL_MODEL__", `data:model/gltf-binary;base64,${thermalModel.toString("base64")}`).replaceAll("</script", "<\\/script")}</script></body></html>`);

  }
  const budgets = Object.fromEntries(captures.map(({ entry, specification }) => [specification.flow, Math.max(Math.round(specification.seek * fps) + Math.round(entry.media.video.duration * fps) + (ambient.has(entry.component.name) ? 15 : 0), entry.component.name === "liquid-text-reveal" ? 420 : 300)]));
  await writeFile(resolve(workspace, "capture-frame-budgets.json"), JSON.stringify(budgets, null, 2));
  await writeFile(configPath, `${JSON.stringify({
    $schema: "https://webreel.dev/schema/v1.json",
    outDir: "./recordings",
    defaultDelay: 0,
    theme: { cursor: { size: 1 } },
    videos: Object.fromEntries(captures.map(({ entry, specification }) => [specification.flow, {
      url: `${pathToFileURL(entry.component.name === "pocket" ? pocketPreviewPath : isStore(entry.component.name) ? storePreviewPath : entry.component.name === "cloudcoil" ? cloudcoilPreviewPath : entry.component.name === "pond" ? pondPreviewPath : entry.component.name === "isometric-builds" ? isometricPreviewPath : previewPath).href}?component=${entry.component.name}`,
      output: `${entry.component.name}.mp4`,
      viewport: entry.component.name === "pocket" || isStore(entry.component.name) ? { width: 1440, height: 900 } : { width: entry.media.video.width, height: entry.media.video.height },
      fps,
      waitFor: "body[data-ready=true]",
      steps: [
        ...(entry.component.name === "halftone" ? [
          { action: "moveTo", selector: ".halftone-start" },
          { action: "pause", ms: 800 },
          { action: "moveTo", selector: ".halftone-end" },
          { action: "pause", ms: 800 },
          { action: "moveTo", selector: ".halftone-start" },
        ] : []),
        ...(entry.component.name === "eyespice" ? [
          { action: "pause", ms: 1000 },
          { action: "moveTo", selector: ".eyespice-rest" },
          { action: "pause", ms: 1000 },
          { action: "moveTo", selector: ".eyespice canvas" },
          { action: "pause", ms: 600 },
          { action: "moveTo", selector: ".eyespice-rest" },
        ] : []),
        ...(entry.component.name === "inline-download" ? [
          { action: "pause", ms: 200 },
          { action: "click", selector: ".inline-download" },
          { action: "moveTo", selector: ".inline-download-media-rest" },
        ] : []),
        ...(entry.component.name === "multi-step-download" ? [
          { action: "pause", ms: 200 },
          { action: "click", selector: ".msd-button" },
          { action: "moveTo", selector: ".download-media-rest" },
        ] : []),
        ...(entry.component.name === "overlay-navigation" ? [
          { action: "pause", ms: 2200 },
          { action: "click", selector: '.site-header-menu[aria-expanded="true"]' },
          { action: "pause", ms: 700 },
          { action: "click", selector: '.site-header-menu[aria-expanded="false"]' },
        ] : []),
        ...(entry.component.name === "cube-archive" ? [
          { action: "pause", ms: 200 },
          { action: "click", selector: '[data-project-index="1"]' },
          { action: "pause", ms: 600 },
          { action: "click", selector: "[data-stage]" },
          { action: "pause", ms: 950 },
          { action: "pause", ms: 900 },
          { action: "click", selector: '[data-action="back"]' },
          { action: "pause", ms: 950 },
          { action: "click", selector: '[data-project-index="0"]' },
          { action: "pause", ms: 600 },
        ] : []),
        ...(specification.movePointer ? [{ action: "moveTo", selector: ".media-scene" }] : []),
        { action: "pause", ms: specification.pause },
      ],
    }])),
  }, null, 2)}\n`);
  execFileSync("npx", ["--offline", "webreel", "validate", "-c", configPath], { cwd: root, stdio: "inherit" });
  execFileSync("npx", ["--offline", "webreel", "record", "-c", configPath, "--dry-run"], { cwd: root, stdio: "inherit" });
}

if (!dryRun) {
  const destination = outputDirectory ?? resolve(root, "public/media");
  const staging = resolve(workspace, "encoded");
  await mkdir(destination, { recursive: true });
  await mkdir(staging, { recursive: true });
  const reports = [];
  for (const { entry, specification } of captures) {
    const { component, media } = entry;
    if (!encodeOnly) execFileSync("node", [resolve(root, "scripts/record-component-media.mjs"), configPath, specification.flow], { cwd: root, stdio: "inherit" });
    const recording = resolve(workspace, `recordings/${component.name}.mp4`);
    const video = resolve(staging, basename(media.video.src));
    const thumbnail = resolve(staging, basename(media.thumbnail.src));
    const frames = Math.round(media.video.duration * fps);
    const start = Math.round(specification.seek * fps);
    const blend = ambient.has(component.name);
    const requiredFrames = start + frames + (blend ? 15 : 0);
    const actualFrames = Number(execFileSync(ffprobe, ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=nb_frames", "-of", "default=noprint_wrappers=1:nokey=1", recording], { encoding: "utf8" }).trim());
    if (!Number.isFinite(actualFrames) || actualFrames < requiredFrames) throw new Error(`Incomplete raw capture for ${component.name}: ${actualFrames} frames, need ${requiredFrames}.`);
    const base = `[0:v]scale=${media.video.width}:${media.video.height}:flags=lanczos:out_range=tv,fps=${fps},trim=start_frame=${start}:end_frame=${requiredFrames},setpts=PTS-STARTPTS`;
    const filter = blend
      ? `${base},split=3[m][t][h];[m]trim=start_frame=15:end_frame=${frames},setpts=PTS-STARTPTS[body];[t]trim=start_frame=${frames},setpts=PTS-STARTPTS,fps=${fps}[tail];[h]trim=end_frame=15,setpts=PTS-STARTPTS,fps=${fps}[head];[tail][head]xfade=transition=fade:duration=0.233333:offset=0[blend];[body][blend]concat=n=2:v=1:a=0,format=yuv420p[out]`
      : `${base},format=yuv420p[out]`;
    const common = ["-hide_banner", "-loglevel", "error", "-y", "-i", recording, "-filter_complex", filter, "-map", "[out]", "-an", "-r", String(fps), "-frames:v", String(frames), "-c:v", "libx264", "-preset", "slow", "-threads", "2", "-profile:v", "high", "-level:v", "3.2", "-pix_fmt", "yuv420p", "-color_range", "tv"];
    const bitrate = Math.floor(targetVideoBytes * 8 / media.video.duration / 1000);
    execFileSync(ffmpeg, [...common, "-crf", "24", "-maxrate", `${bitrate}k`, "-bufsize", `${bitrate}k`, "-movflags", "+faststart", video]);
    if ((await stat(video)).size > maxVideoBytes) {
      const passlog = resolve(staging, `${component.name}-pass`);
      execFileSync(ffmpeg, [...common, "-b:v", `${bitrate}k`, "-pass", "1", "-passlogfile", passlog, "-f", "null", "-"]);
      execFileSync(ffmpeg, [...common, "-b:v", `${bitrate}k`, "-pass", "2", "-passlogfile", passlog, "-movflags", "+faststart", video]);
    }
    execFileSync(ffmpeg, ["-hide_banner", "-loglevel", "error", "-y", "-ss", String(Math.min(specification.thumbnailSeek ?? .5, media.video.duration - .1)), "-i", video, "-frames:v", "1", "-q:v", "3", thumbnail]);
    const report = await verifyComponentMedia(entry, staging);
    for (const file of [video, thumbnail]) {
      const target = resolve(destination, basename(file));
      await copyFile(file, `${target}.tmp`);
      await rename(`${target}.tmp`, target);
      await rm(file);
    }
    await rm(resolve(destination, `${component.name}.gif`), { force: true });
    reports.push(report);
    await writeFile(resolve(workspace, "media-report.json"), `${JSON.stringify(reports, null, 2)}\n`);
    console.log(`Verified ${component.name}: ${report.frames} frames at ${fps} fps, ${report.bytes} bytes.`);
  }
}
