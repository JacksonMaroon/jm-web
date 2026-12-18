import { useEffect } from "react";

type Tool = {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (input: { path?: string }) => unknown;
};

type SiteNavigator = Navigator & {
  modelContext?: {
    registerTool: (tool: Tool) => void;
    unregisterTool: (name: string) => void;
  };
};

export default function WebMCPTools() {
  useEffect(() => {
    const context = (navigator as SiteNavigator).modelContext;
    if (!context?.registerTool) return;

    const routes = Array.from(document.querySelectorAll("main section[id]"), (section) => ({
      path: "/#" + section.id,
      title: section.querySelector("h2")?.textContent,
    }));
    routes.unshift({ path: "/", title: "Jackson Maroon" });
    const currentPath = () => location.pathname + location.hash;
    const empty = { type: "object", properties: {} };
    const tools: Tool[] = [
      {
        name: "get-site-map",
        description: "List sections of Jackson Maroon’s site.",
        inputSchema: empty,
        execute: () => ({ currentPath: currentPath(), routes }),
      },
      {
        name: "navigate-site-route",
        description: "Go to a section of Jackson Maroon’s site.",
        inputSchema: {
          type: "object",
          properties: { path: { type: "string", enum: routes.map(({ path }) => path) } },
          required: ["path"],
        },
        execute: ({ path }) => {
          if (!routes.some((route) => route.path === path)) throw new Error("Unknown section");
          location.hash = path.slice(1);
          return { ok: true, path };
        },
      },
      {
        name: "get-current-page-outline",
        description: "Read the profile and project headings.",
        inputSchema: empty,
        execute: () => ({
          path: currentPath(),
          headings: Array.from(document.querySelectorAll("h1, h2, h3"), (node) => ({
            level: node.tagName.toLowerCase(),
            text: node.textContent.trim(),
          })),
        }),
      },
    ];
    tools.forEach((tool) => context.registerTool(tool));
    return () => tools.forEach(({ name }) => context.unregisterTool(name));
  }, []);
  return null;
}
