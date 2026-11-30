import { describe, expect, it } from "vite-plus/test";

import { notBash } from "#scripts/lint-sh.ts";

const firstLines = new Map([
  ["a.sh", "#!/usr/bin/env bash"],
  ["b.sh", "#!/usr/bin/env zsh"],
  ["c.sh", "#!/bin/sh"],
]);

describe("notBash", () => {
  it("lists every script without the bash shebang", () => {
    expect(notBash([...firstLines.keys()], (script) => firstLines.get(script)!)).toStrictEqual(["b.sh", "c.sh"]);
  });
});
