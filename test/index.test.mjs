import assert from "node:assert/strict";
import test from "node:test";
import { format } from "prettier";
import oryz from "@oryz/prettier-config";

const expectedConfig = {
  endOfLine: "lf",
  printWidth: 150,
  semi: true,
  singleQuote: false,
  tabWidth: 2,
  trailingComma: "none",
  useTabs: false,
  overrides: [
    {
      files: ["*.json", "*.jsonc"],
      options: {
        useTabs: false
      }
    }
  ]
};

test("exports the expected Prettier config object", () => {
  assert.deepEqual(oryz, expectedConfig);
});

test("package self-import resolves to the default export", async () => {
  const imported = await import("@oryz/prettier-config");

  assert.equal(imported.default, oryz);
});

test("Prettier formats with the shared defaults", async () => {
  const source = "const value = 'x'\r\n";
  const output = await format(source, {
    ...oryz,
    parser: "typescript"
  });

  assert.equal(output, 'const value = "x";\n');
});
