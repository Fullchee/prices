import { readFileSync } from "node:fs";
import { describe, expect, it } from "vite-plus/test";

import { networkPaths } from "#scripts/network-paths.ts";

const skipsCache = (path: string) => networkPaths.some((pattern) => pattern.test(path));

describe("networkPaths", () => {
  it("sends sign-in to the network, so an expired session reaches the Access login", () => {
    expect(skipsCache("/sign-in")).toBe(true);
  });

  it("sends the login callback to the network, so Access can set its cookie", () => {
    expect(skipsCache("/cdn-cgi/access/authorized")).toBe(true);
  });

  it("opens the app from the cache", () => {
    expect(skipsCache("/")).toBe(false);
  });

  it("returns to the app after sign-in", () => {
    expect(readFileSync("public/_redirects", "utf8")).toContain("/sign-in / 302");
  });
});
