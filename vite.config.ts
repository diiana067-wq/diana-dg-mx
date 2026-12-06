// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// ---------------------------------------------------------------------------
// GitHub Pages static export
//
// `bun run build:pages` renders the site to static HTML and writes the whole
// site to dist/pages/client. Only that command activates this branch: the
// normal `bun run build` (the Lovable build) is left exactly as it was.
//
// PAGES_BASE          — path the site is served under. "/" for a user site
//                       (username.github.io) or a custom domain, "/<repo>/"
//                       for a project site.
// PAGES_ASSET_ORIGIN  — host that serves the uploaded images. They live at
//                       `/__l5e/...`, relative by default, so a site on another
//                       host needs an absolute origin.
// ---------------------------------------------------------------------------
const PAGES_BUILD = process.env["PAGES_BUILD"] === "1";
const PAGES_BASE = process.env["PAGES_BASE"] || "/";
const PAGES_ASSET_ORIGIN = process.env["PAGES_ASSET_ORIGIN"] || "https://diana-dg-mx.lovable.app";

/** Uploaded assets are referenced as `/__l5e/...`; on another host they need an absolute origin. */
function absoluteAssetOrigin(origin: string) {
  return {
    name: "pages:absolute-asset-origin",
    transform(this: { environment?: { config?: { consumer?: string } } }, code: string, id: string) {
      if (id.includes("node_modules") || !code.includes("/__l5e/")) return null;
      return {
        code: code.replaceAll('"/__l5e/', `"${origin}/__l5e/`).replaceAll("'/__l5e/", `'${origin}/__l5e/`),
        map: null,
      };
    },
  };
}

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    ...(PAGES_BUILD
      ? {
          pages: [{ path: "/" }],
          prerender: { enabled: true, autoStaticPathsDiscovery: false, failOnError: true },
        }
      : {}),
  },
  vite: {
    // Tells the app which build has no server behind it, so the consultation
    // form can save requests straight from the browser there.
    define: { __PAGES_STATIC__: JSON.stringify(PAGES_BUILD) },
    ...(PAGES_BUILD
      ? {
          base: PAGES_BASE,
          plugins: [absoluteAssetOrigin(PAGES_ASSET_ORIGIN)],
          build: { outDir: "dist/pages", emptyOutDir: true },
        }
      : {}),
  },
  ...(PAGES_BUILD ? { nitro: false } : {}),
});
