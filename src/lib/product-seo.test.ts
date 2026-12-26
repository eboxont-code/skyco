import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { breadcrumbScript, productAppScript } from "./seo";
import { projectRegistry } from "./projects";

const SITE = "https://skyco.online";
const productRoutes = [
  {
    slug: "chronos",
    name: "Chronos",
    path: "/chronos",
    routeFile: "../routes/chronos.tsx",
    imagePath: "/og/chronos.jpg",
    category: "UtilitiesApplication",
  },
  {
    slug: "grocery-packs",
    name: "SkyCo Grocery Packs",
    path: "/grocery",
    routeFile: "../routes/grocery.tsx",
    imagePath: "/og/grocery.jpg",
    category: "LifestyleApplication",
  },
  {
    slug: "float",
    name: "Float",
    path: "/float",
    routeFile: "../routes/float.tsx",
    imagePath: "/og/float.jpg",
    category: "FinanceApplication",
  },
] as const;

function readRoute(routeFile: string): string {
  return readFileSync(new URL(routeFile, import.meta.url), "utf8");
}

test("SEO coverage maps each current shipped route exactly once", () => {
  const registryRoutes = projectRegistry
    .filter((project) => project.path)
    .map(({ slug, path }) => ({ slug, path }))
    .sort((a, b) => a.slug.localeCompare(b.slug));
  const metadataRoutes = productRoutes
    .map(({ slug, path }) => ({ slug, path }))
    .sort((a, b) => a.slug.localeCompare(b.slug));
  assert.equal(metadataRoutes.length, 3);
  assert.deepEqual(metadataRoutes, registryRoutes);
});

for (const route of productRoutes) {
  test(`${route.name} exposes consistent canonical and social URLs`, () => {
    const source = readRoute(route.routeFile);
    const canonicalUrl = `${SITE}${route.path}`;
    const imageUrl = `${SITE}${route.imagePath}`;
    const imageConstant = source.match(/const IMAGE = "([^"]+)";/)?.[1];
    assert.ok(source.includes(`const URL = "${canonicalUrl}";`));
    assert.ok(source.includes('{ property: "og:url", content: URL }'));
    assert.ok(source.includes('{ rel: "canonical", href: URL }'));
    assert.ok(source.includes('{ property: "og:title", content: TITLE }'));
    assert.ok(source.includes('{ property: "og:description", content: DESCRIPTION }'));
    if (imageConstant) assert.equal(imageConstant, imageUrl);
    assert.ok(
      source.includes(
        `productAppScript("${route.name}", "${route.path}", DESCRIPTION, "${route.category}")`,
      ),
    );
    assert.ok(source.includes(`{ name: "${route.name}", path: "${route.path}" }`));
  });
}

test("SoftwareApplication and breadcrumb schemas use current canonical paths", () => {
  for (const route of productRoutes) {
    const schema = JSON.parse(
      productAppScript(route.name, route.path, "Description", route.category).children,
    );
    assert.equal(schema["@type"], "SoftwareApplication");
    assert.equal(schema.url, `${SITE}${route.path}`);
    assert.equal(schema.publisher.url, SITE);
    assert.equal(schema.isAccessibleForFree, true);
    assert.equal(schema.offers.price, "0");
    assert.equal(schema.aggregateRating, undefined);
    assert.equal(schema.review, undefined);
    const crumbs = JSON.parse(
      breadcrumbScript([
        { name: "Products", path: "/#tools" },
        { name: route.name, path: route.path },
      ]).children,
    );
    assert.equal(crumbs.itemListElement.at(-1).item, `${SITE}${route.path}`);
  }
});

test("Grocery Packs page and tool instructions describe every supported household size", () => {
  const route = readRoute("../routes/grocery.tsx");
  const context = readFileSync(new URL("./tool-context.ts", import.meta.url), "utf8");
  for (const size of ["1", "2", "4", "6"]) {
    assert.ok(route.includes(size), `Grocery Packs route should mention household size ${size}`);
    assert.ok(
      context.includes(size),
      `Grocery Packs instructions should mention household size ${size}`,
    );
  }
  assert.ok(route.includes("scaled from the 2 and 4 person amounts"));
});
