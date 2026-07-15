# `@oryz/prettier-config`

Reusable Prettier config for my projects.

## Install

```sh
pnpm add -D @oryz/prettier-config prettier
```

## Quick Start

```js
// prettier.config.mjs
import oryz from "@oryz/prettier-config";

export default oryz;
```

## API

| Export | Type | What It Does | Example |
| --- | --- | --- | --- |
| default export | `Config` | The default Prettier config object. | `export default oryz` |

## Defaults

```json
{
  "endOfLine": "lf",
  "printWidth": 150,
  "semi": true,
  "singleQuote": false,
  "tabWidth": 2,
  "trailingComma": "none",
  "useTabs": false,
  "overrides": [
    {
      "files": ["*.json", "*.jsonc"],
      "options": {
        "useTabs": false
      }
    }
  ]
}
```
