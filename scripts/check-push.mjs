import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { basename } from "node:path";

const git = (...args) => execFileSync("git", args, { encoding: "utf8", maxBuffer: 16 * 1024 * 1024 });
const localOnly = /^(?:src\/registry|public\/r|\.private-registry|\.plannotator|\.vercel|\.data|\.build|\.next(?:-[^/]+)?|out|build|coverage|tmp|node_modules)\//;
const rawCapture = /\.(?:gif|webm|mov|mkv|psd|blend|glb)$/i;
const artwork = /^(?:public|src\/app\/fonts)\/.*\.(?:avif|webp|png|jpe?g|svg|mp4|woff2?|ttf|otf|mp3|wav)$/i;

// Read only the proposed Git tree. A different branch or uncommitted edit cannot mask a bad push.
function checkTree(tree) {
  const read = (path) => JSON.parse(git("show", tree + ":" + path));
  const paths = new Set(git("ls-tree", "-rz", "--name-only", tree).split("\0").filter(Boolean));
  const { items } = read("registry.json");
  const { components } = read("components.lock.json");
  const names = new Set(items.map(item => item.name));
  const pins = new Set(components.map(component => component.name));
  const media = new Set();
  const errors = [];
  if (!names.size || names.size !== items.length || pins.size !== components.length) {
    errors.push("Empty registry or duplicate registry entries or pins");
  }
  for (const name of names) {
    if (!pins.has(name)) errors.push("Missing source pin for " + name);
    for (const extension of [".jpg", ".mp4"]) {
      const file = "public/media/" + name + extension;
      media.add(file);
      if (!paths.has(file)) errors.push("Missing preview " + file);
    }
  }
  for (const { name, files } of components) {
    if (!names.has(name)) errors.push("Unused source pin for " + name);
    for (const { publicAsset } of files) {
      if (publicAsset && paths.has("public/" + publicAsset)) errors.push("Already supplied by sync: " + publicAsset);
    }
  }
  const source = git("grep", "-Ih", "-e", ".", tree, "--", "src", "scripts", ":!*.test.*");
  for (const file of paths) {
    if (localOnly.test(file) || rawCapture.test(file) || /^reference\/.*\.(?:png|jpe?g|webp|avif|mp4|html)$/i.test(file)) {
      errors.push("Local or generated file: " + file);
    } else if (file.startsWith("public/media/")) {
      if (!media.has(file)) errors.push("Unused preview: " + file);
    } else if (artwork.test(file) && !source.includes(basename(file))) {
      errors.push("No source reference: " + file);
    }
  }
  if (errors.length) throw new Error(tree.slice(0, 10) + "\n" + errors.join("\n"));
}

function outgoingCommits() {
  const commits = new Set();
  for (const line of readFileSync(0, "utf8").trim().split("\n")) {
    if (!line) continue;
    const [, local, , remote] = line.split(" ");
    if (/^0+$/.test(local)) continue;
    const exclude = /^0+$/.test(remote) ? ["--not", "--remotes"] : ["^" + remote];
    commits.add(local);
    for (const id of git("rev-list", local, ...exclude).trim().split("\n")) {
      if (id) commits.add(id);
    }
  }
  return commits;
}

try {
  const trees = process.argv.includes("--pre-push") ? outgoingCommits() : [git("write-tree").trim()];
  for (const tree of trees) checkTree(tree);
  console.log("Modulo publish check passed.");
} catch (error) {
  console.error("Modulo publish check failed:", error.message);
  process.exitCode = 1;
}
