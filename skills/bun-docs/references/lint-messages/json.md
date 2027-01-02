# Lint messages: json

Messages that bun lint reports for the examples on each rule page, with the line they point to.

## [json/no-duplicate-keys](../docs/lint/rules/json/no-duplicate-keys.md)

- Duplicate key `name` found.
  at: "name": "server"
- Duplicate key `port` found.
  at: "port": 8080,

## [json/no-empty-keys](../docs/lint/rules/json/no-empty-keys.md)

- Empty key found.
  at: "": "app"
- Empty key found.
  at: "  ": "app"

## [json/no-unnormalized-keys](../docs/lint/rules/json/no-unnormalized-keys.md)

- Unnormalized key `café` found.
  at: "café": 1
- Unnormalized key `café` found.
  at: "café": 1

## [json/no-unsafe-values](../docs/lint/rules/json/no-unsafe-values.md)

- The number `1e400` will evaluate to Infinity.
  at: "large": 1e400,
- The number `1e-400` will evaluate to zero.
  at: "small": 1e-400,
- The integer `9007199254740993` is outside the safe integer range.
  at: "id": 9007199254740993,
- Unexpected subnormal number `2.2250738585072009e-308` found, which may cause interoperability issues.
  at: "subnormal": 2.2250738585072009e-308
- Lone surrogate `\ud83d` found.
  at: "emoji": "\ud83d"

## [json/sort-keys](../docs/lint/rules/json/sort-keys.md)

- Expected object keys to be in alphanumeric case-sensitive ascending order. `license` should be before `name`.
  at: "license": "MIT"
- Expected object keys to be in alphanumeric case-sensitive ascending order. `item10` should be before `item2`.
  at: { "item2": 5, "item10": 9 }

## [json/top-level-interop](../docs/lint/rules/json/top-level-interop.md)

- Top level item should be array or object, got `String`.
  at: "app"
- Top level item should be array or object, got `Number`.
  at: 42
