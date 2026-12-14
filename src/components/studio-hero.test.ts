import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";

const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");

test("the supplied lettering remains a transparent vector wordmark", () => {
  const wordmark = read("../../public/brand/modulo-wordmark-white.svg");
  const dimensions = wordmark.match(/viewBox="[\d.]+ [\d.]+ ([\d.]+) ([\d.]+)"/);
  assert.ok(dimensions);
  assert.equal(Number(dimensions[1]), 1028);
  assert.equal(Number(dimensions[2]), 170);
  assert.match(wordmark, /fill="#F0F0ED"/);
  assert.doesNotMatch(wordmark, /<(?:rect|image)\b/);
  const logo = read("./modulo-logo.tsx");
  assert.ok(logo.includes('"/brand/modulo-wordmark-white.svg"'));
  assert.match(logo, /width=\{animated \? 1124 : 1028\} height=\{animated \? 286 : 170\}/);
});
