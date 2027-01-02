# Lint messages: import

Messages that bun lint reports for the examples on each rule page, with the line they point to.

## [import/consistent-type-specifier-style](../docs/lint/rules/import/consistent-type-specifier-style.md)

- Prefer using a top-level type-only import instead of inline type specifiers.
  at: import { type User, type Session } from "./models";
- Prefer using a top-level type-only import instead of inline type specifiers.
  at: import { createUser, type User } from "./models";
- Prefer using inline type specifiers instead of a top-level type-only import.
  at: import type { User } from "./models";

## [import/default](../docs/lint/rules/import/default.md)

- No default export found in imported module `./storage.js`.
  at: import save from "./storage.js";

## [import/dynamic-import-chunkname](../docs/lint/rules/import/dynamic-import-chunkname.md)

- dynamic imports require a leading comment with the webpack chunkname
  at: const settings = await import("./pages/settings.js");
- dynamic imports require a /* foo */ style comment, not a // foo comment
  at: const settings = await import(
- dynamic imports require a block comment padded with spaces - /* foo */
  at: const settings = await import(/*webpackChunkName: "settings"*/ "./pages/settings.js");
- dynamic imports using eager mode do not need a webpackChunkName
  at: const settings = await import(
- dynamic imports require a leading comment with the webpack chunkname
  at: const settings = lazyLoad("./pages/settings.js");
- dynamic imports require a block comment padded with spaces - /* foo */
  at: const settings = await import(/*webpackPrefetch: true*/ "./pages/settings.js");
- dynamic imports require a leading comment in the form /*webpackChunkName: ["']page-[a-z]+["'],? */
  at: const settings = await import(/* webpackChunkName: "settings" */ "./pages/settings.js");

## [import/enforce-node-protocol-usage](../docs/lint/rules/import/enforce-node-protocol-usage.md)

- Prefer `node:fs` over `fs`.
  at: import fs from "fs";
- Prefer `node:path` over `path`.
  at: export { join } from "path";
- Prefer `node:os` over `os`.
  at: const os = require("os");
- Prefer `node:crypto` over `crypto`.
  at: const crypto = await import("crypto");
- Prefer `fs` over `node:fs`.
  at: import fs from "node:fs";

## [import/export](../docs/lint/rules/import/export.md)

- Multiple exports of name `format`.
  at: export * from "./dates.js";
- Multiple exports of name `format`.
  at: export * from "./numbers.js";
- No named exports found in module `./logger.js`.
  at: export * from "./logger.js";
- Multiple exports of name `locale`.
  at: export const locale = "de";
- Multiple exports of name `locale`.
  at: export { fallback as locale };

## [import/exports-last](../docs/lint/rules/import/exports-last.md)

- Export statements should appear at the end of the file
  at: export const retries = 3;

## [import/extensions](../docs/lint/rules/import/extensions.md)

- Missing file extension `js` for `./user`
  at: import { createUser } from "./user";
- Unexpected use of file extension `js` for `./user.js`
  at: import { createUser } from "./user.js";
- Missing file extension for `lodash/fp/map`
  at: import map from "lodash/fp/map";
- Missing file extension for `./user`
  at: import type { User } from "./user";
- Missing file extension for `~/generated/routes`
  at: import { routes } from "~/generated/routes";
- Unexpected use of file extension `ts` for `./user.ts`
  at: import { createUser } from "./user.ts";

## [import/first](../docs/lint/rules/import/first.md)

- Import in body of module; reorder to top.
  at: import { startServer } from "./server.js";
- Absolute imports should come before relative imports.
  at: import express from "express";

## [import/group-exports](../docs/lint/rules/import/group-exports.md)

- Multiple named export declarations; consolidate all named exports into a single export declaration
  at: export const retries = 3;
- Multiple named export declarations; consolidate all named exports into a single export declaration
  at: export function wait(ms) {
- Multiple named export declarations; consolidate all named exports into a single export declaration
  at: export { parse } from "./json.js";
- Multiple named export declarations; consolidate all named exports into a single export declaration
  at: export { stringify } from "./json.js";
- Multiple CommonJS exports; consolidate all exports into a single assignment to `module.exports`
  at: exports.retries = 3;
- Multiple CommonJS exports; consolidate all exports into a single assignment to `module.exports`
  at: module.exports.wait = ms => new Promise(resolve => setTimeout(resolve, ms));

## [import/imports-first](../docs/lint/rules/import/imports-first.md)

- Import in body of module; reorder to top.
  at: import { startServer } from "./server.js";
- Absolute imports should come before relative imports.
  at: import express from "express";

## [import/max-dependencies](../docs/lint/rules/import/max-dependencies.md)

- Maximum number of dependencies (2) exceeded.
  at: const { render } = await import("./render.js");
- Maximum number of dependencies (1) exceeded.
  at: import type { Token } from "./tokens";

## [import/named](../docs/lint/rules/import/named.md)

- fromatDate not found in `./dates.js`
  at: import { fromatDate } from "./dates.js";
- parseDate not found in `./dates.js`
  at: export { parseDate } from "./dates.js";
- parseDate not found in `./dates.js`
  at: const { parseDate } = require("./dates.js");

## [import/namespace](../docs/lint/rules/import/namespace.md)

- `remove` not found in imported namespace `api`.
  at: api.remove("draft");
- `update` not found in imported namespace `api`.
  at: const { update } = api;
- Assignment to member of namespace `api`.
  at: api.save = () => {};
- Unable to validate computed reference to imported namespace `api`.
  at: api[action]("draft");

## [import/newline-after-import](../docs/lint/rules/import/newline-after-import.md)

- Expected 1 empty line after import statement not followed by another import.
  at: import { join } from "node:path";
- Expected 1 empty line after require statement not followed by another require.
  at: const { join } = require("node:path");
- Expected 2 empty lines after import statement not followed by another import.
  at: import { join } from "node:path";

## [import/no-absolute-path](../docs/lint/rules/import/no-absolute-path.md)

- Do not import modules using an absolute path
  at: import config from "/home/ana/app/src/config.js";
- Do not import modules using an absolute path
  at: const logger = require("/home/ana/app/src/logger.js");
- Do not import modules using an absolute path
  at: define(["/home/ana/app/src/logger.js"], function (logger) {

## [import/no-amd](../docs/lint/rules/import/no-amd.md)

- Expected imports instead of AMD define().
  at: define(["./logger"], function (logger) {
- Expected imports instead of AMD require().
  at: require(["./logger", "./config"], function (logger, config) {

## [import/no-anonymous-default-export](../docs/lint/rules/import/no-anonymous-default-export.md)

- Unexpected default export of anonymous function
  at: export default function () {
- Assign arrow function to a variable before exporting as module default
  at: export default items => items.length;
- Assign object to a variable before exporting as module default
  at: export default { port: 3000 };
- Assign call result to a variable before exporting as module default
  at: export default defineConfig({ port: 3000 });

## [import/no-commonjs](../docs/lint/rules/import/no-commonjs.md)

- Expected `import` instead of `require()`
  at: const { parse } = require("./parse");
- Expected `export` or "export default"
  at: module.exports = { run: text => parse(text) };
- Expected `export` or "export default"
  at: exports.run = text => parse(text);
- Expected `import` instead of `require()`
  at: colors = require("colors");
- Expected `export` or "export default"
  at: module.exports = { run };

## [import/no-cycle](../docs/lint/rules/import/no-cycle.md)

- Dependency cycle detected.
  at: import { currentUser } from "./session";

## [import/no-default-export](../docs/lint/rules/import/no-default-export.md)

- Prefer named exports.
  at: export default function formatPrice(cents) {
- Do not alias `formatPrice` as `default`. Just export `formatPrice` itself instead.
  at: export { formatPrice as default };

## [import/no-deprecated](../docs/lint/rules/import/no-deprecated.md)

- Deprecated: Use loadUser() instead.
  at: import { fetchUser } from "./api";
- Deprecated: Use loadUser() instead.
  at: fetchUser(1);
- Deprecated: Use loadUser() instead.
  at: api.fetchUser(1);

## [import/no-duplicates](../docs/lint/rules/import/no-duplicates.md)

- `node:fs/promises` imported multiple times.
  at: import { readFile } from "node:fs/promises";
- `node:fs/promises` imported multiple times.
  at: import { writeFile } from "node:fs/promises";
- `/project/utils.js` imported multiple times.
  at: import { clamp } from "./utils";
- `/project/utils.js` imported multiple times.
  at: import { sum } from "./utils.js";
- `react` imported multiple times.
  at: import { useState } from "react";
- `react` imported multiple times.
  at: import type { ReactNode } from "react";
- `/project/logo.js?inline` imported multiple times.
  at: import { width } from "./logo?inline";
- `/project/logo.js?inline` imported multiple times.
  at: import { height } from "./logo.js?inline";

## [import/no-dynamic-require](../docs/lint/rules/import/no-dynamic-require.md)

- Calls to require() should use string literals
  at: const plugin = require(name);
- Calls to require() should use string literals
  at: const locale = require(`./locales/${language}.json`);
- Calls to import() should use string literals
  at: const locale = await import(`./locales/${language}.js`);

## [import/no-empty-named-blocks](../docs/lint/rules/import/no-empty-named-blocks.md)

- Unexpected empty named import block
  at: import {} from "./setup";
- Unexpected empty named import block
  at: import React, {} from "react";
- Unexpected empty named import block
  at: import type {} from "./types";

## [import/no-extraneous-dependencies](../docs/lint/rules/import/no-extraneous-dependencies.md)

- `ms` should be listed in the project's dependencies. Run `npm i -S ms` to add it
  at: import ms from "ms";
- `ms` should be listed in the project's dependencies, not devDependencies.
  at: import ms from "ms";

## [import/no-import-module-exports](../docs/lint/rules/import/no-import-module-exports.md)

- Cannot use import declarations in modules that export using CommonJS (module.exports = `foo` or exports.bar = `hi`)
  at: import { parse } from "./parse";
- Cannot use import declarations in modules that export using CommonJS (module.exports = `foo` or exports.bar = `hi`)
  at: import { render } from "./render";

## [import/no-internal-modules](../docs/lint/rules/import/no-internal-modules.md)

- Reaching to `./api/users` is not allowed.
  at: import { listUsers } from "./api/users";
- Reaching to `./db/pool` is not allowed.
  at: import { pool } from "./db/pool";

## [import/no-mutable-exports](../docs/lint/rules/import/no-mutable-exports.md)

- Exporting mutable `let` binding, use `const` instead.
  at: export let count = 0;
- Exporting mutable `let` binding, use `const` instead.
  at: let count = 0;

## [import/no-named-as-default](../docs/lint/rules/import/no-named-as-default.md)

- Using exported name `Button` as identifier for default import.
  at: import Button from "./button";

## [import/no-named-as-default-member](../docs/lint/rules/import/no-named-as-default-member.md)

- Caution: `config` also has a named export `load`. Check if you meant to write `import {load} from './config'` instead.
  at: config.load("./app.json");
- Caution: `config` also has a named export `load`. Check if you meant to write `import {load} from './config'` instead.
  at: const { load } = config;

## [import/no-named-default](../docs/lint/rules/import/no-named-default.md)

- Use default import syntax to import `React`.
  at: import { default as React, useState } from "react";
- Use default import syntax to import `User`.
  at: import type { default as User } from "./user";

## [import/no-named-export](../docs/lint/rules/import/no-named-export.md)

- Named exports are not allowed.
  at: export const taxRate = 0.2;
- Named exports are not allowed.
  at: export function formatPrice(cents) {
- Named exports are not allowed.
  at: export * from "./prices";
- Named exports are not allowed.
  at: export type Price = number;
- Named exports are not allowed.
  at: export interface Cart {

## [import/no-namespace](../docs/lint/rules/import/no-namespace.md)

- Unexpected namespace import.
  at: import * as utils from "./utils";

## [import/no-nodejs-modules](../docs/lint/rules/import/no-nodejs-modules.md)

- Do not import Node.js builtin module `fs`
  at: import fs from "fs";
- Do not import Node.js builtin module `node:path`
  at: import { join } from "node:path";
- Do not import Node.js builtin module `os`
  at: const os = require("os");
- Do not import Node.js builtin module `path`
  at: import { join } from "path";

## [import/no-relative-packages](../docs/lint/rules/import/no-relative-packages.md)

- Relative import from another package is not allowed. Use `@acme/ui/button.js` instead of `../ui/button.js`
  at: import { Button } from "../ui/button.js";

## [import/no-relative-parent-imports](../docs/lint/rules/import/no-relative-parent-imports.md)

- Relative imports from parent directories are not allowed. Please either pass what you're importing through at runtime (dependency injection), move `home.js` to same directory as `../api.js` or consider making `../api.js` a package.
  at: import { getUser } from "../api.js";

## [import/no-restricted-paths](../docs/lint/rules/import/no-restricted-paths.md)

- Unexpected path `../server/db.js` imported in restricted zone.
  at: import { query } from "../server/db.js";

## [import/no-self-import](../docs/lint/rules/import/no-self-import.md)

- Module imports itself.
  at: import * as cart from "./cart.js";
- Module imports itself.
  at: const { version } = require("."); // undefined

## [import/no-unassigned-import](../docs/lint/rules/import/no-unassigned-import.md)

- Imported module should be assigned
  at: import "./register-globals.js";
- Imported module should be assigned
  at: import {} from "lodash";
- Imported module should be assigned
  at: require("./patch-console.js");

## [import/no-unresolved](../docs/lint/rules/import/no-unresolved.md)

- Unable to resolve path to module `./utils/fromat.js`.
  at: import { formatDate } from "./utils/fromat.js";
- Unable to resolve path to module `a-package-that-is-not-installed`.
  at: import leftPad from "a-package-that-is-not-installed";

## [import/no-unused-modules](../docs/lint/rules/import/no-unused-modules.md)

- exported declaration `formatTime` not used within other modules
  at: export function formatTime(date) {}
- No exports found
  at: function formatDate(date) {}

## [import/no-useless-path-segments](../docs/lint/rules/import/no-useless-path-segments.md)

- Useless path segments for `./../format.js`, should be `../format.js`
  at: import { formatDate } from "./../format.js";
- Useless path segments for `../pages/header.js`, should be `./header.js`
  at: import { Header } from "../pages/header.js";
- Useless path segments for `./parts/index.js`, should be `./parts`
  at: import { Footer } from "./parts/index.js";

## [import/no-webpack-loader-syntax](../docs/lint/rules/import/no-webpack-loader-syntax.md)

- Unexpected `!` in `style-loader!css-loader!./app.css`. Do not use import syntax to configure webpack loaders.
  at: import styles from "style-loader!css-loader!./app.css";
- Unexpected `!` in `raw-loader!./notes.txt`. Do not use import syntax to configure webpack loaders.
  at: const notes = require("raw-loader!./notes.txt");

## [import/order](../docs/lint/rules/import/order.md)

- `express` import should occur before import of `./format.js`
  at: import express from "express";
- `node:fs` import should occur before import of `./format.js`
  at: import fs from "node:fs";
- There should be at least one empty line between import groups
  at: import fs from "node:fs";
- `readFile` import should occur before import of `writeFile`
  at: import { writeFile, readFile } from "node:fs/promises";
- `chalk` import should occur before import of `express`
  at: import chalk from "chalk";
- `@/components/button` import should occur before import of `../config.js`
  at: import { Button } from "@/components/button";
- `./format.ts` import should occur before type import of `node:http`
  at: import { formatDate } from "./format.ts";

## [import/prefer-default-export](../docs/lint/rules/import/prefer-default-export.md)

- Prefer default export on a file with single export.
  at: export function formatDate(date) {
- Prefer default export to be present on every file that has export.
  at: export function formatTime(date) {}

## [import/unambiguous](../docs/lint/rules/import/unambiguous.md)

- This module could be parsed as a valid script.
  at: function greet(name) {
- This module could be parsed as a valid script.
  at: const { greet } = await import("./greet.js");
