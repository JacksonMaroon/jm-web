import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const projectRoot = new URL("../", import.meta.url);
const dist = new URL("dist/", projectRoot);

// Use the same tree for prerendering and hydration. No HTTP listener is needed.
const vite = await createServer({
  appType: "custom",
  logLevel: "error",
  mode: "production",
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, hmr: false, watch: null },
});

let markup;
let projects;
try {
  const { default: App } = await vite.ssrLoadModule("/src/App.tsx");
  ({ projects } = await vite.ssrLoadModule("/src/projects.ts"));
  markup = renderToString(createElement(App));
} finally {
  await vite.close();
}

const output = new URL("index.html", dist);
const html = await readFile(output, "utf8");
const placeholder = '<div id="root"></div>';
if (!html.includes(placeholder)) {
  throw new Error("Run vite build first to create a fresh homepage shell.");
}

const metadata = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
const graph = metadata["@graph"];
const profile = graph.find((entry) => entry["@type"] === "ProfilePage");
const list = graph.find((entry) => entry["@type"] === "ItemList");
const markdown = await readFile(new URL("llms.txt", dist), "utf8");
const sitemap = await readFile(new URL("sitemap.xml", dist), "utf8");

if (!sitemap.includes(`<lastmod>${profile.dateModified}</lastmod>`)) {
  throw new Error("Update the sitemap and profile date together.");
}
if (list.numberOfItems !== projects.length || list.itemListElement.length !== projects.length) {
  throw new Error("The structured project list is out of sync with the homepage.");
}
for (const [index, project] of projects.entries()) {
  const { item, position } = list.itemListElement[index];
  const url = project.source ?? profile.url + "#" + project.id;
  if (item.name !== project.title || item.url !== url || position !== index + 1 ||
      !markdown.includes(`[${project.title}](${url})`)) {
    throw new Error(`Check structured data and Markdown for ${project.title}.`);
  }
}

await writeFile(output, html.replace(placeholder, () => `<div id="root">${markup}</div>`));
await copyFile(new URL("llms.txt", dist), new URL("agent-profile.md", dist));

// Also support plain static hosts that do not read the deployment redirects.
const { redirects } = JSON.parse(await readFile(new URL("vercel.json", projectRoot), "utf8"));
for (const { source, destination, has } of redirects) {
  if (has || !/^\/[a-z0-9/-]+$/.test(source)) continue;
  const target = destination.slice(2);
  if (destination !== "/" && (!destination.startsWith("/#") || !markup.includes(`id="${target}"`))) {
    throw new Error(`Missing destination for ${source}.`);
  }
  const folder = new URL(source.slice(1) + "/", dist);
  await mkdir(folder, { recursive: true });
  await writeFile(new URL("index.html", folder), `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Jackson Maroon</title>
  <meta name="robots" content="noindex, follow">
  <link rel="canonical" href="${profile.url}">
  <meta http-equiv="refresh" content="0; url=${destination}">
</head>
<body><a href="${destination}">Jackson Maroon</a></body>
</html>
`);
}
