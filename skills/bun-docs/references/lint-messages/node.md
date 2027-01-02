# Lint messages: node

Messages that bun lint reports for the examples on each rule page, with the line they point to.

## [n/callback-return](../docs/lint/rules/node/callback-return.md)

- Expected return with your callback function.
  at: callback(new Error("missing id"));
- Expected return with your callback function.
  at: res.send(401);

## [n/exports-style](../docs/lint/rules/node/exports-style.md)

- Unexpected access to `exports`.
  at: exports.parse = function parse(text) {
- Unexpected access to `module.exports`.
  at: module.exports = { parse };
- Unexpected assignment to `exports`.
  at: exports = { parse };
- Unexpected access to `module.exports`.
  at: module.exports = exports = function parse(text) {};
- Unexpected assignment to `exports`.
  at: module.exports = exports = function parse(text) {};

## [n/global-require](../docs/lint/rules/node/global-require.md)

- Unexpected require().
  at: const fs = require("fs");
- Unexpected require().
  at: require("./debug");
- Unexpected require().
  at: parse: require("./parse"),
- Unexpected require().
  at: const debug = process.env.DEBUG && require("./debug");

## [n/handle-callback-err](../docs/lint/rules/node/handle-callback-err.md)

- Expected error to be handled.
  at: fs.readFile("config.json", (err, data) => {
- Expected error to be handled.
  at: server.close(function (error) {
- Expected error to be handled.
  at: socket.end(function (err) {

## [n/no-exports-assign](../docs/lint/rules/node/no-exports-assign.md)

- Unexpected assignment to `exports`.
  at: exports = {

## [n/no-mixed-requires](../docs/lint/rules/node/no-mixed-requires.md)

- Do not mix `require` and other declarations.
  at: const fs = require("fs"),
- Do not mix core, module, file and computed requires.
  at: const fs = require("fs"),
- Do not mix core, module, file and computed requires.
  at: const fs = require("node:fs"),
- Do not mix `require` and other declarations.
  at: const express = require("express"),

## [n/no-new-require](../docs/lint/rules/node/no-new-require.md)

- Unexpected use of `new` operator with `require`
  at: const app = new require("./app");

## [n/no-path-concat](../docs/lint/rules/node/no-path-concat.md)

- Use `path.join()` or `path.resolve()` instead of string concatenation
  at: const config = __dirname + "/config.json";
- Use `path.join()` or `path.resolve()` instead of string concatenation
  at: const cache = `${__dirname}/cache/${name}`;
- Use `path.join()` or `path.resolve()` instead of string concatenation
  at: const logs = __dirname + path.sep + "logs";

## [n/no-process-env](../docs/lint/rules/node/no-process-env.md)

- Disallowed usage of `process.env`.
  at: if (process.env.NODE_ENV === "development") {
- Disallowed usage of `process.env`.
  at: const port = process.env.PORT;
- Disallowed usage of `process.env`.
  at: const { NODE_ENV } = process.env;

## [n/no-process-exit](../docs/lint/rules/node/no-process-exit.md)

- Don't use process.exit(); throw an error instead.
  at: process.exit(1);

## [n/no-sync](../docs/lint/rules/node/no-sync.md)

- Unexpected sync method: `readFileSync`.
  at: const page = fs.readFileSync("index.html", "utf8");
- Unexpected sync method: `readFileSync`.
  at: return fs.readFileSync("index.html", "utf8");

## [n/no-top-level-await](../docs/lint/rules/node/no-top-level-await.md)

- Top-level `await` prevents this module from being loaded with `require(esm)`.
  at: export const db = await connect();
- Top-level `await` prevents this module from being loaded with `require(esm)`.
  at: for await (const row of db.rows()) {
- Top-level `await` prevents this module from being loaded with `require(esm)`.
  at: await run(process.argv.slice(2));

## [n/no-unsupported-features/es-builtins](../docs/lint/rules/node/no-unsupported-features/es-builtins.md)

- The `Object.hasOwn` is still an experimental feature and is not supported until Node.js 16.9.0. The configured version range is `>=16.0.0`.
  at: if (Object.hasOwn(user, "email")) {
- The `Object.groupBy` is still an experimental feature and is not supported until Node.js 21.0.0. The configured version range is `>=20.0.0`.
  at: const byKind = Object.groupBy(items, (item) => item.kind);

## [n/no-unsupported-features/es-syntax](../docs/lint/rules/node/no-unsupported-features/es-syntax.md)

- `class-static-block` is not supported until Node.js >=16.11.0. The configured version range is `>=16.0.0`.
  at: static {
- `regexp-v-flag` is not supported until Node.js >=20.0.0. The configured version range is `>=16.0.0`.
  at: const word = /[\p{L}--[a-z]]/v;
- `array-string-prototype-at` is not supported until Node.js >=16.6.0. The configured version range is `>=16.0.0`.
  at: const last = steps.at(-1);
- `logical-assignment-operators` is not supported until Node.js >=15.0.0. The configured version range is `>=14.0.0`.
  at: options.retries ??= 3;

## [n/no-unsupported-features/node-builtins](../docs/lint/rules/node/no-unsupported-features/node-builtins.md)

- The `util.parseArgs` is still an experimental feature and is not supported until Node.js 20.0.0. The configured version range is `>=16.0.0`.
  at: import { parseArgs } from "node:util";
- The `fetch` is still an experimental feature and is not supported until Node.js 21.0.0. The configured version range is `>=16.0.0`.
  at: const response = await fetch(values.url);
- The `import.meta.dirname` is still an experimental feature and is not supported until Node.js 24.0.0 (backported: ^22.16.0). The configured version range is `>=16.0.0`.
  at: console.log(import.meta.dirname);
- The `sqlite` is still an experimental feature The configured version range is `>=22.5.0`.
  at: import { DatabaseSync } from "node:sqlite";
- The `sqlite` is not an experimental feature until Node.js 22.5.0. The configured version range is `>=22.0.0`.
  at: import { DatabaseSync } from "node:sqlite";
- The `sqlite` is not an experimental feature until Node.js 22.5.0. The configured version range is `>=22.0.0`.The `sqlite.DatabaseSync` is still an experimental feature and is not supported until Node.js 22.5.0. The configured version range is `>=22.0.0`.
  at: import { DatabaseSync } from "node:sqlite";
