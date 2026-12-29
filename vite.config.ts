import { cloudflare } from "@cloudflare/vite-plugin";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite-plus";

// The Cloudflare plugin starts workerd, which can't load the test runner; tests reach D1 through getPlatformProxy instead.
// eslint-disable-next-line node/no-process-env -- Vitest marks its own runs only through this env var.
const appPlugins = process.env["VITEST"]
  ? []
  : [
      cloudflare({ viteEnvironment: { name: "ssr" } }),
      tanstackStart({
        // One prerendered shell serves every page, so the app opens offline; data comes from server functions.
        spa: { enabled: true, prerender: { outputPath: "/index" } },
        router: { addExtensions: true },
      }),
      viteReact(),
    ];

export default defineConfig({
  plugins: appPlugins,
  fmt: {
    printWidth: 120,
    // The shopping notes are a pasted export, kept as written.
    ignorePatterns: [
      "bun.lock",
      "tools/oxlint/anti-slop/**",
      "Shopping Notes (Price comparisons).md",
      // TanStack Router writes this file on every dev and build run.
      "src/routeTree.gen.ts",
    ],
  },
  lint: {
    // The Workflow tool runs its scripts with top-level await and injected globals, which these rules reject.
    ignorePatterns: ["tools/oxlint/anti-slop/**", "src/routeTree.gen.ts", ".claude/workflows/**"],
    plugins: ["eslint", "typescript", "unicorn", "oxc", "import", "promise", "node"],
    categories: {
      correctness: "error",
      suspicious: "error",
      perf: "error",
      pedantic: "error",
      style: "error",
      restriction: "error",
    },
    jsPlugins: [
      { name: "vite-plus", specifier: "vite-plus/oxlint-plugin" },
      { name: "anti-slop", specifier: "./tools/oxlint/anti-slop/index.ts" },
    ],
    rules: {
      "vite-plus/prefer-vite-plus-imports": "error",
      "anti-slop/no-array-filter-map": "error",
      "anti-slop/no-reduce-accumulator-copy": "error",
      "anti-slop/no-chained-type-assertions": "error",
      "anti-slop/no-conditional-empty-object-spread": "error",
      "anti-slop/no-known-value-widening": "error",
      "anti-slop/no-module-mocking": "error",
      "anti-slop/no-object-parameters": "error",
      "anti-slop/no-reflect-apply": "error",
      "anti-slop/no-reflect-get": "error",
      "anti-slop/no-shape-in-symbol-names": "error",
      "anti-slop/no-unknown-parameters": "error",
      "anti-slop/no-unknown-returns": "error",
      "anti-slop/no-unknown-type-aliases": "error",
      "anti-slop/no-unsafe-dictionary-type": "error",
      "anti-slop/no-widen-then-assert": "error",
      "anti-slop/require-readable-spacing": "error",
      "anti-slop/require-safety-comment-for-type-assertion": "error",
      "anti-slop/no-runtime-typeof": ["error", { allowInTypeGuards: true }],
      "eslint/max-lines": ["error", { max: 800 }],
      // Route files name their component before its declaration; function declarations are hoisted, so this is safe.
      "eslint/no-use-before-define": ["error", { functions: false }],
      "eslint/no-duplicate-imports": ["error", { allowSeparateTypeImports: true }],
      "unicorn/filename-case": ["error", { cases: { camelCase: true, kebabCase: true } }],
      "typescript/consistent-type-definitions": ["error", "type"],
      // `!!x` narrows x for TypeScript; Boolean(x) doesn't.
      "eslint/no-implicit-coercion": "off",
      // anti-slop/require-safety-comment-for-type-assertion allows a cast that states why it's safe; this bans them all.
      "typescript/no-unsafe-type-assertion": "off",
      // Comments often open with a code name such as wrangler or bun.
      "eslint/capitalized-comments": "off",
      // `void promise` marks a deliberate fire-and-forget for no-floating-promises.
      "eslint/no-void": ["error", { allowAsStatement: true }],
      // typescript/require-await covers this without clashing with promise-function-async.
      "eslint/require-await": "off",
      // Each pair below contradicts its partner, so only one side can be on.
      "import/no-named-export": "off",
      "import/prefer-default-export": "off",
      "import/group-exports": "off",
      "import/exports-last": "off",
      "unicorn/no-null": "off",
      "eslint/no-undefined": "off",
      "unicorn/no-nested-ternary": "off",
      // The target is modern browsers, Workers and Node, so these ES5-era bans only add noise.
      "oxc/no-optional-chaining": "off",
      "oxc/no-async-await": "off",
      "oxc/no-rest-spread-properties": "off",
      // Ordering, declaration and naming style that the formatter and code review already own.
      "eslint/one-var": "off",
      "eslint/sort-keys": "off",
      "eslint/sort-imports": "off",
      "eslint/curly": "off",
      "eslint/no-ternary": "off",
      "eslint/func-style": "off",
      "eslint/id-length": "off",
      "eslint/no-continue": "off",
      "eslint/no-plusplus": "off",
      "eslint/prefer-named-capture-group": "off",
      // max-lines at 800 is the one size cap kept.
      "eslint/max-statements": "off",
      "eslint/max-lines-per-function": "off",
      "eslint/max-params": "off",
      "eslint/complexity": "off",
      "import/max-dependencies": "off",
      // Types are inferred at boundaries; anti-slop's no-unknown-* rules catch the risky ones.
      "typescript/explicit-function-return-type": "off",
      "typescript/explicit-module-boundary-types": "off",
      "typescript/prefer-readonly-parameter-types": "off",
      // noUncheckedIndexedAccess makes `!` the honest way to say an index exists.
      "typescript/no-non-null-assertion": "off",
      // Nullable strings and counts read clearer as plain truthiness checks.
      "typescript/strict-boolean-expressions": "off",
      // Prices, store hours and test data are plain numbers; naming each adds noise.
      "eslint/no-magic-numbers": "off",
    },
    overrides: [
      {
        files: ["**/*.test.ts"],
        plugins: ["vitest"],
        rules: {
          "vitest/consistent-test-it": ["error", { fn: "it", withinDescribe: "it" }],
          // Each pair contradicts its partner or prefer-strict-equal, so only one side can be on.
          "vitest/prefer-to-be-truthy": "off",
          "vitest/prefer-to-be-falsy": "off",
          // Titles are sentences about behavior, not function names.
          "vitest/prefer-describe-function-title": "off",
          "vitest/prefer-lowercase-title": "off",
          "vitest/max-expects": "off",
          "vitest/require-mock-type-parameters": "off",
          // vp test sets the timeout, and every test awaits or asserts synchronously.
          "vitest/prefer-expect-assertions": "off",
          "vitest/require-test-timeout": "off",
          "vitest/no-hooks": "off",
          // Vite+ requires explicit imports from vite-plus/test.
          "vitest/no-importing-vitest-globals": "off",
        },
      },
      {
        // An ambient declaration file must stay a script, or its namespace stops being global.
        files: ["**/*.d.ts"],
        rules: { "import/unambiguous": "off" },
      },
      {
        // Vite+ and commitlint load their config from a default export; Workers load their handler from one.
        files: ["vite.config.ts", "commitlint.config.ts", "src/worker/index.ts"],
        rules: { "import/no-default-export": "off" },
      },
      {
        // CLIs print results, exit with a status and await at the top level.
        files: ["scripts/**"],
        rules: {
          "eslint/no-console": "off",
          "unicorn/no-process-exit": "off",
          "node/no-top-level-await": "off",
          "node/no-sync": "off",
          "import/no-nodejs-modules": "off",
        },
      },
    ],
    options: { typeAware: true, typeCheck: true, reportUnusedDisableDirectives: "error" },
  },
  test: {
    include: ["**/*.test.ts"],
    exclude: ["node_modules/**", "tools/oxlint/anti-slop/**"],
    environment: "node",
  },
});
