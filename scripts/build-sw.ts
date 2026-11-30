// Runs after `vp build`: Start writes the prerendered shell, index.html, only after Vite's own build hooks finish.
import { generateSW } from "workbox-build";

const { count, warnings } = await generateSW({
  globDirectory: "dist/client",
  globPatterns: ["**/*.{js,css,html,svg,png,webmanifest}"],
  swDest: "dist/client/sw.js",
  navigateFallback: "/index.html",
  // Server functions need the network and the Access check.
  navigateFallbackDenylist: [/^\/_serverFn\//u],
  skipWaiting: true,
  clientsClaim: true,
  sourcemap: false,
});

for (const warning of warnings) console.warn(warning);

console.log(`sw.js precaches ${count} files.`);
