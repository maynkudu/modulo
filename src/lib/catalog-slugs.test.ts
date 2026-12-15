import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import nextConfig from "../../next.config";
import sitemap from "../app/sitemap";
import { allCatalogItems, getCatalogPath, getCatalogSlug, getPreviewPath } from "./catalog";
import { getComponentMetadata, getComponentStructuredData } from "./seo";

const renamedModules = [
  { name: "liquid-input", slug: "aftertype", category: "components", preview: "view" },
  { name: "sprite-racer", slug: "switchback", category: "pages", preview: "play" },
];

test("every module has a unique documentation route", () => {
  const slugs = allCatalogItems.map(({ component }) => getCatalogSlug(component.name));
  assert.equal(new Set(slugs).size, allCatalogItems.length);
  for (const { component } of allCatalogItems) {
    const slug = getCatalogSlug(component.name);
    assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    if (component.name === "root-infection") {
      assert.equal(component.title, "Cursor Corruption");
      assert.equal(getCatalogPath(component.name), "/components/root-infection");
      assert.equal(getPreviewPath(component.name), "/view/root-infection");
    } else if (slug !== component.name) {
      assert.equal(slug.replaceAll("-", ""), component.title.toLowerCase().replace(/[^a-z0-9]/g, ""));
    }
    assert.ok(existsSync(new URL(`../app/(site)${getCatalogPath(component.name)}/page.tsx`, import.meta.url)), `${component.title} documentation route is missing`);
    const preview = getPreviewPath(component.name);
    const route = preview.startsWith("/play/") ? `${preview}/page.tsx` : "/view/[slug]/page.tsx";
    assert.ok(existsSync(new URL(`../app${route}`, import.meta.url)), `${component.title} preview route is missing`);
  }
});

test("renamed modules use their public names without changing source identifiers", () => {
  for (const { name, slug, category, preview } of renamedModules) {
    assert.ok(allCatalogItems.some(({ component }) => component.name === name));
    assert.equal(getCatalogSlug(name), slug);
    assert.equal(getCatalogPath(name), `/${category}/${slug}`);
    assert.equal(getPreviewPath(name), `/${preview}/${slug}`);
  }
  assert.equal(getCatalogSlug("diwali-26"), "diwali-26");
  assert.equal(getCatalogSlug("eyespice"), "eyespice");
});

test("every old documentation and preview URL permanently redirects in one step", async () => {
  const redirects = await nextConfig.redirects?.();
  assert.ok(redirects);
  for (const { name, slug, category, preview } of renamedModules) {
    for (const prefix of [category, preview]) {
      const source = `/${prefix}/${name}`;
      const destination = `/${prefix}/${slug}`;
      assert.ok(redirects.some(redirect => redirect.source === source && redirect.destination === destination && redirect.permanent === true), `${source} needs a permanent redirect`);
      assert.ok(!redirects.some(redirect => redirect.source === destination), `${destination} must not redirect again`);
    }
  }
  assert.ok(redirects.some(redirect => redirect.source === "/components/2048" && redirect.destination === "/pages/2048"));
});

test("metadata, structured data and sitemap publish canonical name-matched URLs", () => {
  const paths = new Set(sitemap().map(entry => new URL(entry.url).pathname));
  for (const { component } of allCatalogItems) {
    const path = getCatalogPath(component.name);
    const metadata = getComponentMetadata(component);
    assert.equal(new URL(String(metadata.alternates?.canonical)).pathname, path);
    for (const node of getComponentStructuredData(component)["@graph"]) {
      assert.equal(new URL(node.url).pathname, path);
    }
    assert.ok(paths.has(path), `${path} is absent from the sitemap`);
    assert.ok(paths.has(getPreviewPath(component.name)), `${component.title} preview is absent from the sitemap`);
  }
  for (const { name, category, preview } of renamedModules) {
    assert.ok(!paths.has(`/${category}/${name}`));
    assert.ok(!paths.has(`/${preview}/${name}`));
  }
});
