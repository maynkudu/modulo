import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { basename, join } from "node:path";
import { test, type TestContext } from "node:test";
import { allCatalogItems } from "../src/lib/catalog";
import { componentMediaPolicy, verifyMediaFiles, verifyMediaMetadata } from "./component-media-policy";

const entry = allCatalogItems[0];
const videoName = basename(entry.media.video.src);
const posterName = basename(entry.media.thumbnail.src);

async function fixture(context: TestContext) {
  const directory = await mkdtemp(join(tmpdir(), "modulo-media-policy-"));
  context.after(() => rm(directory, { recursive: true, force: true }));
  await writeFile(join(directory, videoName), "video");
  await writeFile(join(directory, posterName), "poster");
  return directory;
}

test("accepts the current catalog metadata and a complete preview pair", async context => {
  allCatalogItems.forEach(verifyMediaMetadata);
  await verifyMediaFiles([entry], await fixture(context));
});

test("accepts exactly one million bytes and rejects one byte more", async context => {
  const directory = await fixture(context);
  await writeFile(join(directory, videoName), Buffer.alloc(componentMediaPolicy.maxVideoBytes));
  await verifyMediaFiles([entry], directory);
  await writeFile(join(directory, videoName), Buffer.alloc(componentMediaPolicy.maxVideoBytes + 1));
  await assert.rejects(verifyMediaFiles([entry], directory), /exceeds 1000000 bytes/);
});

test("allows the approved Liquid Glass reel duration and size only for that module", async context => {
  const glass = allCatalogItems.find(item => item.component.name === "liquid-glass");
  assert.ok(glass);
  const directory = await fixture(context);
  await rm(join(directory, videoName));
  await rm(join(directory, posterName));
  const glassVideo = basename(glass.media.video.src);
  const glassPoster = basename(glass.media.thumbnail.src);
  const media = { ...glass.media, video: { ...glass.media.video, duration: 9.6 } };
  verifyMediaMetadata({ ...glass, media });
  await writeFile(join(directory, glassVideo), Buffer.alloc(2_750_000));
  await writeFile(join(directory, glassPoster), "poster");
  await verifyMediaFiles([{ ...glass, media }], directory);
  await writeFile(join(directory, glassVideo), Buffer.alloc(3_000_001));
  await assert.rejects(verifyMediaFiles([{ ...glass, media }], directory), /exceeds 3000000 bytes/);
  assert.throws(() => verifyMediaMetadata({ ...entry, media: { ...entry.media, video: { ...entry.media.video, duration: 9.6 } } }), /Invalid media metadata/);
  assert.throws(() => verifyMediaMetadata({ ...glass, media: { ...media, video: { ...media.video, duration: 9.7 } } }), /Invalid media metadata/);
});

test("matches the pinned reference dimensions for the ten-second datepicker demo", async context => {
  const datepicker = allCatalogItems.find(item => item.component.name === "liquid-datepicker");
  assert.ok(datepicker);
  const directory = await fixture(context);
  await rm(join(directory, videoName));
  await rm(join(directory, posterName));
  const datepickerVideo = basename(datepicker.media.video.src);
  const datepickerPoster = basename(datepicker.media.thumbnail.src);
  const media = { ...datepicker.media, video: { ...datepicker.media.video, duration: 10 } };
  assert.equal(media.video.width, 960);
  assert.equal(media.video.height, 720);
  verifyMediaMetadata({ ...datepicker, media });
  await writeFile(join(directory, datepickerVideo), Buffer.alloc(componentMediaPolicy.maxVideoBytes));
  await writeFile(join(directory, datepickerPoster), "poster");
  await verifyMediaFiles([{ ...datepicker, media }], directory);
  assert.throws(() => verifyMediaMetadata({ ...datepicker, media: { ...media, video: { ...media.video, duration: 10.1 } } }), /Invalid media metadata/);
  await writeFile(join(directory, datepickerVideo), Buffer.alloc(componentMediaPolicy.maxVideoBytes + 1));
  await assert.rejects(verifyMediaFiles([{ ...datepicker, media }], directory), /exceeds 1000000 bytes/);
});

test("rejects a module listed in more than one category", async context => {
  await assert.rejects(verifyMediaFiles([entry, entry], await fixture(context)), /Duplicate catalog module/);
});

for (const name of ["old.gif", "raw-capture.mp4", "recording.mov"]) {
  test(`rejects uncataloged ${name}`, async context => {
    const directory = await fixture(context);
    await writeFile(join(directory, name), "unexpected");
    await assert.rejects(verifyMediaFiles([entry], directory), /Unexpected component media/);
  });
}

test("rejects a missing poster", async context => {
  const directory = await fixture(context);
  await rm(join(directory, posterName));
  await assert.rejects(verifyMediaFiles([entry], directory), /ENOENT/);
});

for (const video of [
  { ...entry.media.video, width: 1200 },
  { ...entry.media.video, height: 481 },
  { ...entry.media.video, duration: 6.1 },
  { ...entry.media.video, duration: 4.001 },
]) {
  test(`rejects invalid video metadata ${JSON.stringify(video)}`, () => {
    assert.throws(() => verifyMediaMetadata({ ...entry, media: { ...entry.media, video } }), /Invalid media metadata/);
  });
}

test("rejects a poster with different dimensions", () => {
  assert.throws(() => verifyMediaMetadata({ ...entry, media: {
    ...entry.media, thumbnail: { ...entry.media.thumbnail, height: entry.media.video.height + 2 },
  } }), /Invalid media metadata/);
});
