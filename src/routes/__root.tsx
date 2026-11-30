import { HeadContent, Outlet, Scripts, createRootRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import stylesUrl from "#src/styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Prices" },
      { name: "theme-color", content: "#0a7d32" },
    ],
    links: [
      { rel: "stylesheet", href: stylesUrl },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "icon", href: "/icon.svg", type: "image/svg+xml" },
      // iOS ignores the manifest icons and SVG touch icons.
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
    ],
  }),
  component: RootDocument,
});

function RootDocument() {
  useEffect(() => {
    // The dev server builds no service worker.
    if (import.meta.env.PROD) void navigator.serviceWorker.register("/sw.js");
  }, []);

  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <h1>Prices</h1>
        <Outlet />
        <Scripts />
      </body>
    </html>
  );
}
