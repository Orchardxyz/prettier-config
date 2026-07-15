import type { Config } from "prettier";

const oryz: Config = {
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
        useTabs: false,
      },
    },
  ],
};

export default oryz;
