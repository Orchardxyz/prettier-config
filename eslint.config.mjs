import oryz from "@oryz/eslint-config";
import globals from "globals";

export default [
  {
    ignores: ["dist/**", "node_modules/**", ".pnpm-store/**"]
  },
  ...oryz(),
  {
    files: ["**/*.js", "**/*.mjs"],
    languageOptions: {
      globals: {
        ...globals.node
      }
    }
  }
];
