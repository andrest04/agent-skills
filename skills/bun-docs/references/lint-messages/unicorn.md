# Lint messages: unicorn

Messages that bun lint reports for the examples on each rule page, with the line they point to.

## [unicorn/catch-error-name](../docs/lint/rules/unicorn/catch-error-name.md)

- The catch parameter `e` should be named `error`
  at: } catch (e) {
- The catch parameter `err` should be named `error`
  at: save(user).catch(err => console.log(err.message));
- The catch parameter `ex` should be named `error`
  at: save(user).then(done, ex => console.log(ex.message));

## [unicorn/consistent-assert](../docs/lint/rules/unicorn/consistent-assert.md)

- Inconsistent assert usage.
  at: assert(user.isActive);

## [unicorn/consistent-date-clone](../docs/lint/rules/unicorn/consistent-date-clone.md)

- Unnecessary `.getTime()` call
  at: const deadline = new Date(start.getTime());

## [unicorn/consistent-empty-array-spread](../docs/lint/rules/unicorn/consistent-empty-array-spread.md)

- Prefer consistent types when spreading a ternary in an array literal.
  at: const args = ["build", ...(watch ? ["--watch", "--hot"] : "")];
- Prefer consistent types when spreading a ternary in an array literal.
  at: const letters = ["a", ...(more ? "bc" : [])];

## [unicorn/consistent-existence-index-check](../docs/lint/rules/unicorn/consistent-existence-index-check.md)

- Prefer `=== -1` over `< 0` to check non-existence.
  at: if (index < 0) {
- Prefer `!== -1` over `>= 0` to check non-existence.
  at: if (index >= 0) {

## [unicorn/consistent-function-scoping](../docs/lint/rules/unicorn/consistent-function-scoping.md)

- Function `withTax` does not capture any variables from its parent scope
  at: export function totalPrice(items) {

## [unicorn/consistent-template-literal-escape](../docs/lint/rules/unicorn/consistent-template-literal-escape.md)

- Invalid escape sequence in template literal.
  at: const usage = `Write $\{name} to insert the name`;
- Invalid escape sequence in template literal.
  at: const help = `Write \$\{name} to insert the name`;

## [unicorn/custom-error-definition](../docs/lint/rules/unicorn/custom-error-definition.md)

- The `name` property should be set to `ValidationError`.
  at: class ValidationError extends Error {}
- Pass the error message to `super()` instead of setting `this.message`.
  at: super();
- The `name` property should be set to `ValidationError`.
  at: this.name = this.constructor.name;
- Invalid class name, use `ValidationError`.
  at: class Validation extends Error {

## [unicorn/empty-brace-spaces](../docs/lint/rules/unicorn/empty-brace-spaces.md)

- No spaces inside empty pair of braces allowed
  at: const cache = { };
- No spaces inside empty pair of braces allowed
  at: function noop() {
- No spaces inside empty pair of braces allowed
  at: class Store { }

## [unicorn/error-message](../docs/lint/rules/unicorn/error-message.md)

- Pass a message to the Error constructor.
  at: if (value === undefined) throw new Error();
- Error message should not be an empty string.
  at: if (value === "") throw new TypeError("");
- Error message should be a string.
  at: if (value > 65_535) throw new RangeError({ value });
- Pass a message to the AggregateError constructor.
  at: throw new AggregateError(errors);

## [unicorn/escape-case](../docs/lint/rules/unicorn/escape-case.md)

- Use uppercase characters for the value of the escape sequence.
  at: const copyright = "\xa9 2026";
- Use uppercase characters for the value of the escape sequence.
  at: const price = `${amount}\u00a0EUR`;
- Use uppercase characters for the value of the escape sequence.
  at: const smile = "\u{1f600}";
- Use uppercase characters for the value of the escape sequence.
  at: const escape = /\x1b\[\d+m/;

## [unicorn/explicit-length-check](../docs/lint/rules/unicorn/explicit-length-check.md)

- Use `.length > 0` when checking length is not zero.
  at: if (items.length) {
- Use `.size === 0` when checking size is zero.
  at: if (!selected.size) {
- Use `.length > 0` when checking length is not zero.
  at: const hasErrors = errors.length >= 1;
- Use `.length > 0` when checking length is not zero.
  at: const first = items.length && items[0];
- Use `.length !== 0` when checking length is not zero.
  at: if (items.length > 0) {

## [unicorn/explicit-timer-delay](../docs/lint/rules/unicorn/explicit-timer-delay.md)

- `setTimeout` should have an explicit delay argument.
  at: setTimeout(() => input.focus());
- `setInterval` should have an explicit delay argument.
  at: window.setInterval(poll);
- `setTimeout` should not have an explicit delay of `0`.
  at: setTimeout(() => input.focus(), 0);

## [unicorn/filename-case](../docs/lint/rules/unicorn/filename-case.md)

- Filename should be in kebab-case
  at: export function userProfile() {}
- Filename should be in kebab-case, or PascalCase
  at: export const UserProfile = () => <section />;
- Filename should be in kebab-case
  at: export function render() {}

## [unicorn/import-style](../docs/lint/rules/unicorn/import-style.md)

- Use default import for module `node:path`.
  at: import { join } from "node:path";
- Use named import for module `node:util`.
  at: import util from "node:util";
- Use namespace or default import for module `path`.
  at: const { join } = require("path");
- Use default import for module `chalk`.
  at: const chalk = await import("chalk");
- Use named import for module `react`.
  at: import React from "react";
- Use default import for module `node:path`.
  at: export { join } from "node:path";

## [unicorn/max-nested-calls](../docs/lint/rules/unicorn/max-nested-calls.md)

- Call is nested too deeply. Maximum allowed is 3.
  at: save(normalize(parse(read(file))));
- Call is nested too deeply. Maximum allowed is 2.
  at: save(normalize(parse(text)));

## [unicorn/new-for-builtins](../docs/lint/rules/unicorn/new-for-builtins.md)

- Use `new Array()` instead of `Array()`
  at: const slots = Array(3);
- Use `new Map()` instead of `Map()`
  at: const seen = Map();
- Use `new Error()` instead of `Error()`
  at: const failure = Error("Not found");
- Use `String(new Date())` instead of `Date()`
  at: const now = Date();
- Use `Boolean()` instead of `new Boolean()`
  at: const enabled = new Boolean(false);
- Use `Number()` instead of `new Number()`
  at: const total = new Number(input.value);

## [unicorn/no-abusive-eslint-disable](../docs/lint/rules/unicorn/no-abusive-eslint-disable.md)

- Unexpected `eslint-disable` comment that does not specify any rules to disable.
  at: console.log(user.name); // eslint-disable-line
- Unexpected `oxlint-disable` comment that does not specify any rules to disable.
  at: // oxlint-disable-next-line
- Unexpected `eslint-disable` comment that does not specify any rules to disable.
  at: /* eslint-disable */
- Unexpected `eslint-disable` comment that does not specify any rules to disable.
  at: console.log(user.name); // eslint-disable-line -- needed for debugging

## [unicorn/no-accessor-recursion](../docs/lint/rules/unicorn/no-accessor-recursion.md)

- Disallow recursive access to `this` within getters.
  at: return this.name;
- Disallow recursive access to `this` within setters.
  at: this.name = value.trim();
- Disallow recursive access to `this` within getters.
  at: const { theme } = this;

## [unicorn/no-anonymous-default-export](../docs/lint/rules/unicorn/no-anonymous-default-export.md)

- This function default export is missing a name
  at: export default function (user) {
- This function default export is missing a name
  at: export default (user) => `${user.first} ${user.last}`;
- This class default export is missing a name
  at: module.exports = class {

## [unicorn/no-array-callback-reference](../docs/lint/rules/unicorn/no-array-callback-reference.md)

- Avoid passing a function reference directly to iterator methods
  at: const sizes = ["10", "10", "10"].map(parseInt); // [10, NaN, 2]
- Avoid passing a function reference directly to iterator methods
  at: const lines = users.map(formatUser);

## [unicorn/no-array-fill-with-reference-type](../docs/lint/rules/unicorn/no-array-fill-with-reference-type.md)

- Do not use a reference value as the fill value.
  at: const grid = new Array(3).fill([]);
- Do not use a reference value as the fill value.
  at: const week = new Array(7).fill(empty);

## [unicorn/no-array-for-each](../docs/lint/rules/unicorn/no-array-for-each.md)

- Do not use `Array#forEach`
  at: users.forEach((user) => {
- Do not use `Array#forEach`
  at: lines.forEach((line, index) => {

## [unicorn/no-array-method-this-argument](../docs/lint/rules/unicorn/no-array-method-this-argument.md)

- Avoid using `thisArg` with array iteration methods
  at: const mine = items.filter(function (item) {
- Avoid using `thisArg` with array iteration methods
  at: const rows = items.map(table.renderRow, table);
- Avoid using `thisArg` with array iteration methods
  at: }, view);

## [unicorn/no-array-reduce](../docs/lint/rules/unicorn/no-array-reduce.md)

- Don't use `Array#reduce()` and `Array#reduceRight()`, use `for` loops instead.
  at: const byId = users.reduce((result, user) => {
- Don't use `Array#reduce()` and `Array#reduceRight()`, use `for` loops instead.
  at: const total = prices.reduce((sum, price) => sum + price, 0);

## [unicorn/no-array-reverse](../docs/lint/rules/unicorn/no-array-reverse.md)

- Use `Array#toReversed()` instead of `Array#reverse()`.
  at: const newestFirst = posts.reverse();
- Use `Array#toReversed()` instead of `Array#reverse()`.
  at: const newestFirst = [...posts].reverse();
- Use `Array#toReversed()` instead of `Array#reverse()`.
  at: posts.reverse();

## [unicorn/no-array-sort](../docs/lint/rules/unicorn/no-array-sort.md)

- Use `Array#toSorted()` instead of `Array#sort()`.
  at: const ranked = players.sort((a, b) => b.score - a.score);
- Use `Array#toSorted()` instead of `Array#sort()`.
  at: const ranked = [...players].sort((a, b) => b.score - a.score);
- Use `Array#toSorted()` instead of `Array#sort()`.
  at: players.sort((a, b) => b.score - a.score);

## [unicorn/no-await-expression-member](../docs/lint/rules/unicorn/no-await-expression-member.md)

- Do not access a member directly from an await expression.
  at: const name = (await getUser(id)).name;
- Do not access a member directly from an await expression.
  at: const first = (await getPosts(id))[0];
- Do not access a member directly from an await expression.
  at: return (await fetch(url)).json();

## [unicorn/no-await-in-promise-methods](../docs/lint/rules/unicorn/no-await-in-promise-methods.md)

- Promise in `Promise.all()` should not be awaited.
  at: const [user, posts] = await Promise.all([await loadUser(id), await loadPosts(id)]);

## [unicorn/no-confusing-array-with](../docs/lint/rules/unicorn/no-confusing-array-with.md)

- Avoid using a negative index with `Array#with()`.
  at: const updated = scores.with(-1, 100);
- Avoid using `.length` as the index in `Array#with()`.
  at: const longer = scores.with(scores.length, 100); // throws a RangeError

## [unicorn/no-console-spaces](../docs/lint/rules/unicorn/no-console-spaces.md)

- Do not use trailing spaces with `console.log` parameters
  at: console.log("Total: ", total);
- Do not use leading spaces with `console.error` parameters
  at: console.error(path, " was not found");
- Do not use trailing spaces with `console.info` parameters
  at: console.info(`Saved ${count} files `, "in", elapsed);

## [unicorn/no-document-cookie](../docs/lint/rules/unicorn/no-document-cookie.md)

- Do not use `document.cookie` directly.
  at: document.cookie = "theme=dark; path=/";

## [unicorn/no-empty-file](../docs/lint/rules/unicorn/no-empty-file.md)

- Empty files are not allowed.
  at: // TODO: move the date helpers here
- Empty files are not allowed.
  at: "use strict";

## [unicorn/no-hex-escape](../docs/lint/rules/unicorn/no-hex-escape.md)

- Use Unicode escapes instead of hexadecimal escapes.
  at: const notice = "\xA9 2026 Example Inc.";
- Use Unicode escapes instead of hexadecimal escapes.
  at: const reset = `\x1B[0m`;
- Use Unicode escapes instead of hexadecimal escapes.
  at: const controlCharacters = /[\x00-\x1F]/;

## [unicorn/no-immediate-mutation](../docs/lint/rules/unicorn/no-immediate-mutation.md)

- Do not call `push()` immediately after initializing an array.
  at: fruits.push("plum");
- Do not assign a property immediately after initializing an object literal.
  at: user.role = "admin";
- Do not call `.add()` immediately after initializing a Set.
  at: seen.add("pear");
- Do not call `.set()` immediately after initializing a Map.
  at: prices.set("pear", 2);

## [unicorn/no-instanceof-array](../docs/lint/rules/unicorn/no-instanceof-array.md)

- Use `Array.isArray()` instead of `instanceof Array`.
  at: return value instanceof Array ? value : [value];

## [unicorn/no-instanceof-builtins](../docs/lint/rules/unicorn/no-instanceof-builtins.md)

- Do not use `instanceof` with built-in constructors
  at: if (value instanceof String) return "text";
- Do not use `instanceof` with built-in constructors
  at: if (value instanceof Function) return "callback";
- Do not use `instanceof` with built-in constructors
  at: if (value instanceof Date || value instanceof TypeError) {
- Do not use `instanceof` with built-in constructors
  at: if (reason instanceof Error) {
- Do not use `instanceof` with built-in constructors
  at: if (target instanceof HTMLElement) {

## [unicorn/no-invalid-fetch-options](../docs/lint/rules/unicorn/no-invalid-fetch-options.md)

- `body` is not allowed when method is `GET`
  at: body: JSON.stringify(user),
- `body` is not allowed when method is `HEAD`
  at: body: "name=Ada",

## [unicorn/no-invalid-remove-event-listener](../docs/lint/rules/unicorn/no-invalid-remove-event-listener.md)

- Invalid `removeEventListener` call.
  at: button.removeEventListener("click", () => save());
- Invalid `removeEventListener` call.
  at: window.removeEventListener("resize", this.layout.bind(this));

## [unicorn/no-length-as-slice-end](../docs/lint/rules/unicorn/no-length-as-slice-end.md)

- Passing `length` as the end argument of a `slice` call is unnecessary.
  at: const rest = items.slice(1, items.length);

## [unicorn/no-lonely-if](../docs/lint/rules/unicorn/no-lonely-if.md)

- Unexpected `if` as the only statement in a `if` block without `else`.
  at: if (user.isAdmin) {

## [unicorn/no-magic-array-flat-depth](../docs/lint/rules/unicorn/no-magic-array-flat-depth.md)

- Magic number for `Array.prototype.flat` depth is not allowed.
  at: const cells = tables.flat(2);

## [unicorn/no-negated-condition](../docs/lint/rules/unicorn/no-negated-condition.md)

- Unexpected negated condition.
  at: if (!user) {
- Unexpected negated condition.
  at: const label = count !== 1 ? "items" : "item";

## [unicorn/no-negation-in-equality-check](../docs/lint/rules/unicorn/no-negation-in-equality-check.md)

- Negated expression is not allowed in equality check.
  at: if (!user.role === "admin") {

## [unicorn/no-nested-ternary](../docs/lint/rules/unicorn/no-nested-ternary.md)

- Unexpected nested ternary expression without parentheses.
  at: const size = width > 1200 ? "large" : width > 600 ? "medium" : "small";
- Unexpected deeply nested ternary expression.
  at: const size = width > 1200 ? "large" : (width > 600 ? "medium" : (width > 300 ? "small" : "tiny"));

## [unicorn/no-new-array](../docs/lint/rules/unicorn/no-new-array.md)

- Do not use `new Array(singleArgument)`.
  at: const slots = new Array(10);
- Do not use `new Array(singleArgument)`.
  at: const list = new Array(input);

## [unicorn/no-new-buffer](../docs/lint/rules/unicorn/no-new-buffer.md)

- Use `Buffer.alloc()` or `Buffer.from()` instead of the deprecated `new Buffer()` constructor.
  at: const header = new Buffer(16);
- Use `Buffer.alloc()` or `Buffer.from()` instead of the deprecated `new Buffer()` constructor.
  at: const name = new Buffer("Ada", "utf8");

## [unicorn/no-null](../docs/lint/rules/unicorn/no-null.md)

- Do not use `null` literals
  at: let selected = null;
- Do not use `null` literals
  at: if (selected === null) {

## [unicorn/no-object-as-default-parameter](../docs/lint/rules/unicorn/no-object-as-default-parameter.md)

- Do not use an object literal as default for parameter `options`.
  at: function connect(options = { retries: 3, secure: true }) {

## [unicorn/no-process-exit](../docs/lint/rules/unicorn/no-process-exit.md)

- Don't use `process.exit()`
  at: process.exit(1);

## [unicorn/no-single-promise-in-promise-methods](../docs/lint/rules/unicorn/no-single-promise-in-promise-methods.md)

- Wrapping single-element array with `Promise.all()` is unnecessary.
  at: await Promise.all([saveDraft()]);
- Wrapping single-element array with `Promise.all()` is unnecessary.
  at: const [user] = await Promise.all([loadUser()]);
- Wrapping single-element array with `Promise.race()` is unnecessary.
  at: const posts = await Promise.race([loadPosts()]);

## [unicorn/no-static-only-class](../docs/lint/rules/unicorn/no-static-only-class.md)

- Use an object instead of a `class` with only `static` members.
  at: class Temperature {

## [unicorn/no-thenable](../docs/lint/rules/unicorn/no-thenable.md)

- Do not add `then` to an object.
  at: then(next) {
- Do not add `then` to a class.
  at: then() {}
- Do not export `then`.
  at: export function then() {}
- Do not add `then` to a class.
  at: response.then = () => {};
- Do not add `then` to an object.
  at: Object.defineProperty(response, "then", { value: 1 });

## [unicorn/no-this-assignment](../docs/lint/rules/unicorn/no-this-assignment.md)

- Do not assign `this` to `self`
  at: const self = this;

## [unicorn/no-typeof-undefined](../docs/lint/rules/unicorn/no-typeof-undefined.md)

- Compare with `undefined` directly instead of using `typeof`.
  at: if (typeof name === "undefined") {
- Compare with `undefined` directly instead of using `typeof`.
  at: return typeof options.loud !== "undefined";
- Compare with `undefined` directly instead of using `typeof`.
  at: const isServer = typeof window === "undefined";

## [unicorn/no-unnecessary-array-flat-depth](../docs/lint/rules/unicorn/no-unnecessary-array-flat-depth.md)

- Passing `1` as the `depth` argument is unnecessary.
  at: const tags = posts.map(post => post.tags).flat(1);

## [unicorn/no-unnecessary-array-splice-count](../docs/lint/rules/unicorn/no-unnecessary-array-splice-count.md)

- Passing `queue.length` as the `deleteCount` argument is unnecessary.
  at: queue.splice(3, queue.length);
- Passing `Infinity` as the `deleteCount` argument is unnecessary.
  at: queue.splice(3, Infinity);
- Passing `Number.POSITIVE_INFINITY` as the `deleteCount` argument is unnecessary.
  at: const firstThree = queue.toSpliced(3, Number.POSITIVE_INFINITY);

## [unicorn/no-unnecessary-await](../docs/lint/rules/unicorn/no-unnecessary-await.md)

- Unexpected `await` on a non-Promise value
  at: const users = await [fetchUser(ids[0]), fetchUser(ids[1])];
- Unexpected `await` on a non-Promise value
  at: const retries = await 3;
- Unexpected `await` on a non-Promise value
  at: const total = await (users.length + retries);

## [unicorn/no-unnecessary-slice-end](../docs/lint/rules/unicorn/no-unnecessary-slice-end.md)

- Passing `items.length` as the `end` argument is unnecessary.
  at: const rest = items.slice(1, items.length);
- Passing `Infinity` as the `end` argument is unnecessary.
  at: const extension = filename.slice(dot, Infinity);
- Passing `Number.POSITIVE_INFINITY` as the `end` argument is unnecessary.
  at: const tail = lines.slice(-5, Number.POSITIVE_INFINITY);

## [unicorn/no-unreadable-array-destructuring](../docs/lint/rules/unicorn/no-unreadable-array-destructuring.md)

- Array destructuring may not contain consecutive ignored values.
  at: const [, , , year] = match;
- Array destructuring may not contain consecutive ignored values.
  at: function area([, , width, height]) {

## [unicorn/no-unreadable-iife](../docs/lint/rules/unicorn/no-unreadable-iife.md)

- IIFE with parenthesized arrow function body is considered unreadable.
  at: const label = (() => (count === 1 ? "item" : "items"))();

## [unicorn/no-useless-collection-argument](../docs/lint/rules/unicorn/no-useless-collection-argument.md)

- The empty array is useless
  at: const seen = new Set([]);
- The undefined is useless
  at: const cache = new Map(undefined);
- The empty array is useless
  at: return new Set(items ?? []);

## [unicorn/no-useless-error-capture-stack-trace](../docs/lint/rules/unicorn/no-useless-error-capture-stack-trace.md)

- Do not use `Error.captureStackTrace(…)` in the constructor of an Error subclass
  at: Error.captureStackTrace(this, ValidationError);

## [unicorn/no-useless-fallback-in-spread](../docs/lint/rules/unicorn/no-useless-fallback-in-spread.md)

- Empty fallbacks in spreads are unnecessary
  at: const headers = { accept: "application/json", ...(extraHeaders || {}) };
- Empty fallbacks in spreads are unnecessary
  at: return fetch(url, { ...(options ?? {}), headers });

## [unicorn/no-useless-iterator-to-array](../docs/lint/rules/unicorn/no-useless-iterator-to-array.md)

- `for…of` can iterate over an iterable, `.toArray()` is unnecessary.
  at: for (const name of users.keys().toArray()) {
- `new Set(…)` accepts an iterable, `.toArray()` is unnecessary.
  at: const ids = new Set(users.values().map(user => user.id).toArray());
- Spread works on iterables, `.toArray()` is unnecessary.
  at: const list = [...users.values().toArray()];
- `Iterator` has a `.some()` method, `.toArray()` is unnecessary.
  at: const hasAdmin = users.values().toArray().some(user => user.admin);

## [unicorn/no-useless-length-check](../docs/lint/rules/unicorn/no-useless-length-check.md)

- Found a useless array length check
  at: if (errors.length > 0 && errors.some(error => error.fatal)) {
- Found a useless array length check
  at: const isDone = tasks.length === 0 || tasks.every(task => task.done);
- Found a useless array length check
  at: const hasDraft = posts.some(post => post.draft) && posts.length !== 0;

## [unicorn/no-useless-promise-resolve-reject](../docs/lint/rules/unicorn/no-useless-promise-resolve-reject.md)

- Prefer `throw error` over `return Promise.reject(error)`.
  at: return Promise.reject(new Error("missing id"));
- Prefer `return value` over `return Promise.resolve(value)`.
  at: return Promise.resolve(cache.get(id));
- Prefer `return value` over `return Promise.resolve(value)`.
  at: fetchUser().then(user => Promise.resolve(user.name));
- Prefer `yield value` over `yield Promise.resolve(value)`.
  at: yield Promise.resolve(firstPage);

## [unicorn/no-useless-spread](../docs/lint/rules/unicorn/no-useless-spread.md)

- Using a spread operator here creates a new array unnecessarily.
  at: const colors = [...["red", "green"], extra];
- Using a spread operator here creates a new object unnecessarily.
  at: const config = { ...{ debug: false }, ...overrides };
- Using a spread operator here creates a new array unnecessarily.
  at: log(...["saved", file]);
- `Set` accepts an iterable, so it's unnecessary to convert the iterable to an array.
  at: const unique = new Set([...names]);
- Using a spread operator here creates a new array unnecessarily.
  at: for (const entry of [...map.entries()]) {
- Using a spread operator here creates a new array unnecessarily.
  at: const upper = [...names.map(name => name.toUpperCase())];
- Using a spread operator here creates a new array unnecessarily.
  at: const results = [...(await Promise.all(jobs))];

## [unicorn/no-useless-switch-case](../docs/lint/rules/unicorn/no-useless-switch-case.md)

- Useless case in switch statement.
  at: case "banned":

## [unicorn/no-useless-undefined](../docs/lint/rules/unicorn/no-useless-undefined.md)

- Do not use useless `undefined`.
  at: let selected = undefined;
- Do not use useless `undefined`.
  at: function find(id, fallback = undefined) {
- Do not use useless `undefined`.
  at: return undefined;
- Do not use useless `undefined`.
  at: return load(id, undefined);
- Do not use useless `undefined`.
  at: const noop = () => undefined;

## [unicorn/no-zero-fractions](../docs/lint/rules/unicorn/no-zero-fractions.md)

- Don't use a zero fraction in the number.
  at: const scale = 1.0;
- Don't use a zero fraction in the number.
  at: const opacity = 0.50;
- Don't use a dangling dot in the number.
  at: const total = 10.;
- Don't use a zero fraction in the number.
  at: const limit = 2.0e3;

## [unicorn/number-literal-case](../docs/lint/rules/unicorn/number-literal-case.md)

- Unexpected number literal prefix in uppercase.
  at: const mask = 0XFF;
- Unexpected hexadecimal digits in lowercase.
  at: const color = 0xff8800;
- Unexpected number literal prefix in uppercase.
  at: const flags = 0B1010;
- Unexpected number literal prefix in uppercase.
  at: const mode = 0O755;
- Unexpected exponential notation in uppercase.
  at: const big = 1.5E9;

## [unicorn/numeric-separators-style](../docs/lint/rules/unicorn/numeric-separators-style.md)

- Invalid group length in numeric value.
  at: const population = 1000000;
- Invalid group length in numeric value.
  at: const price = 12_34_567;
- Invalid group length in numeric value.
  at: const color = 0xFF8800;
- Invalid group length in numeric value.
  at: const flags = 0b10101010;
- Invalid group length in numeric value.
  at: const population = 10_00000;
- Invalid group length in numeric value.
  at: const timeout = 30_000;
- Invalid group length in numeric value.
  at: const pi = 3.14159265;

## [unicorn/prefer-add-event-listener](../docs/lint/rules/unicorn/prefer-add-event-listener.md)

- Prefer `addEventListener()` over their `on`-function counterparts.
  at: button.onclick = () => save(form);
- Prefer `addEventListener()` over their `on`-function counterparts.
  at: window.onload = null;

## [unicorn/prefer-array-find](../docs/lint/rules/unicorn/prefer-array-find.md)

- Prefer `find` over filtering and accessing the first result.
  at: const admin = users.filter(user => user.isAdmin)[0];
- Prefer `find` over filtering and accessing the first result.
  at: const first = users.filter(user => user.isActive).shift();
- Prefer `find` over filtering and accessing the first result.
  at: const [owner] = users.filter(user => user.isOwner);
- Prefer `find` over filtering and accessing the first result.
  at: const newest = users.filter(user => user.isActive).at(-1);
- Prefer `find` over filtering and accessing the first result.
  at: const lastGuest = users.filter(user => user.isGuest).pop();
- Prefer `find` over filtering and accessing the first result.
  at: const admins = users.filter(user => user.isAdmin);

## [unicorn/prefer-array-flat](../docs/lint/rules/unicorn/prefer-array-flat.md)

- Prefer Array#flat() over legacy techniques to flatten arrays.
  at: const a = pages.flatMap(items => items);
- Prefer Array#flat() over legacy techniques to flatten arrays.
  at: const b = pages.reduce((all, items) => all.concat(items), []);
- Prefer Array#flat() over legacy techniques to flatten arrays.
  at: const c = pages.reduce((all, items) => [...all, ...items], []);
- Prefer Array#flat() over legacy techniques to flatten arrays.
  at: const d = [].concat(...pages);
- Prefer Array#flat() over legacy techniques to flatten arrays.
  at: const e = [].concat.apply([], pages);

## [unicorn/prefer-array-flat-map](../docs/lint/rules/unicorn/prefer-array-flat-map.md)

- `Array.flatMap` performs `Array.map` and `Array.flat` in one step.
  at: const tags = posts.map(post => post.tags).flat();
- `Array.flatMap` performs `Array.map` and `Array.flat` in one step.
  at: const words = lines.map(line => line.split(" ")).flat(1);
- Prefer a single `.flatMap(…)` over `.filter(…).flatMap(…)`.
  at: const points = lines.filter(line => line.visible).flatMap(line => [line.start, line.end]);

## [unicorn/prefer-array-index-of](../docs/lint/rules/unicorn/prefer-array-index-of.md)

- Prefer `indexOf` over `findIndex` for simple equality checks
  at: const index = names.findIndex(name => name === "admin");
- Prefer `indexOf` over `findIndex` for simple equality checks
  at: const last = names.findLastIndex(name => name === current);

## [unicorn/prefer-array-some](../docs/lint/rules/unicorn/prefer-array-some.md)

- Prefer `.some(…)` over `.find(…)` or `.findLast(…)`.
  at: if (users.find(user => user.isAdmin)) {
- Prefer `.some(…)` over `.find(…)` or `.findLast(…)`.
  at: const hasAdmin = users.find(user => user.isAdmin) !== undefined;
- Prefer `.some(…)` over `.findIndex(…)` or `.findLastIndex(…)`.
  at: const hasGuest = users.findIndex(user => user.isGuest) !== -1;
- Prefer `.some(…)` over non-zero length check from `.filter(…)`.
  at: const hasActive = users.filter(user => user.isActive).length > 0;

## [unicorn/prefer-at](../docs/lint/rules/unicorn/prefer-at.md)

- Prefer `.at()` over `[index]`.
  at: const last = items[items.length - 1];
- Prefer `.at()` over `slice()[0]`.
  at: const secondToLast = items.slice(-2)[0];
- Prefer `.at()` over `slice().pop/shift`.
  at: const tail = items.slice(-1).pop();
- Prefer `.at()` over `_.last()`.
  at: const newest = _.last(items);
- Prefer `.at()` over `charAt()`.
  at: const end = name.charAt(name.length - 1);
- Prefer `String#at()` over `String#substring()` when getting one character.
  at: const letter = name.substring(index, index + 1);
- Prefer `.at()` over `[index]`.
  at: const first = items[0];
- Prefer `.at()` over `charAt()`.
  at: const third = name.charAt(2);
- Prefer `.at()` over `utils.last()`.
  at: const newest = utils.last(items);

## [unicorn/prefer-bigint-literals](../docs/lint/rules/unicorn/prefer-bigint-literals.md)

- Prefer bigint literals over `BigInt(...)`.
  at: const zero = BigInt(0);
- Prefer bigint literals over `BigInt(...)`.
  at: const limit = BigInt("9007199254740993");
- Prefer bigint literals over `BigInt(...)`.
  at: const mask = BigInt(0xFF);

## [unicorn/prefer-blob-reading-methods](../docs/lint/rules/unicorn/prefer-blob-reading-methods.md)

- Prefer `Blob#text()` over `FileReader#readAsText(blob)`.
  at: reader.readAsText(file);
- Prefer `Blob#arrayBuffer()` over `FileReader#readAsArrayBuffer(blob)`.
  at: reader.readAsArrayBuffer(file);

## [unicorn/prefer-class-fields](../docs/lint/rules/unicorn/prefer-class-fields.md)

- Prefer class field declaration over `this` assignment in constructor for static values.
  at: this.count = 0;
- Encountered same-named class field declaration and `this` assignment in constructor.
  at: this.count = 0;

## [unicorn/prefer-classlist-toggle](../docs/lint/rules/unicorn/prefer-classlist-toggle.md)

- Prefer `classList.toggle()` over `classList.add()` and `classList.remove()`
  at: if (isOpen) {
- Prefer `classList.toggle()` over `classList.add()` and `classList.remove()`
  at: isOpen ? menu.classList.add("open") : menu.classList.remove("open");
- Prefer `classList.toggle()` over `classList.add()` and `classList.remove()`
  at: menu.classList[isOpen ? "add" : "remove"]("open");

## [unicorn/prefer-code-point](../docs/lint/rules/unicorn/prefer-code-point.md)

- Prefer `codePointAt` over `charCodeAt`
  at: const code = text.charCodeAt(0);
- Prefer `fromCodePoint` over `fromCharCode`
  at: const letter = String.fromCharCode(code);

## [unicorn/prefer-date-now](../docs/lint/rules/unicorn/prefer-date-now.md)

- Prefer `Date.now()` over `new Date().getTime()`
  at: const start = new Date().getTime();
- Prefer `Date.now()` over `new Date()`
  at: const stamp = +new Date();
- Prefer `Date.now()` over `new Date()`
  at: const elapsed = new Date() - start;

## [unicorn/prefer-default-parameters](../docs/lint/rules/unicorn/prefer-default-parameters.md)

- Prefer default parameters over reassignment for `name`.
  at: name = name || "stranger";
- Prefer default parameters over reassignment for `port`.
  at: const actualPort = port ?? 8080;

## [unicorn/prefer-dom-node-append](../docs/lint/rules/unicorn/prefer-dom-node-append.md)

- Prefer `Node#append()` over `Node#appendChild()` for DOM nodes.
  at: list.appendChild(item);

## [unicorn/prefer-dom-node-dataset](../docs/lint/rules/unicorn/prefer-dom-node-dataset.md)

- Prefer using `dataset` over `setAttribute`.
  at: element.setAttribute("data-user-id", user.id);
- Prefer using `dataset` over `getAttribute`.
  at: const id = element.getAttribute("data-user-id");
- Prefer using `dataset` over `hasAttribute`.
  at: if (element.hasAttribute("data-user-id")) {
- Prefer using `dataset` over `removeAttribute`.
  at: element.removeAttribute("data-user-id");

## [unicorn/prefer-dom-node-remove](../docs/lint/rules/unicorn/prefer-dom-node-remove.md)

- Prefer `childNode.remove()` over `parentNode.removeChild(childNode)`.
  at: item.parentNode.removeChild(item);
- Prefer `childNode.remove()` over `parentNode.removeChild(childNode)`.
  at: list.removeChild(list.firstChild);

## [unicorn/prefer-dom-node-text-content](../docs/lint/rules/unicorn/prefer-dom-node-text-content.md)

- Prefer `.textContent` over `.innerText`.
  at: const title = heading.innerText;
- Prefer `.textContent` over `.innerText`.
  at: status.innerText = "Saved";
- Prefer `.textContent` over `.innerText`.
  at: const { innerText } = heading;

## [unicorn/prefer-event-target](../docs/lint/rules/unicorn/prefer-event-target.md)

- Prefer `EventTarget` over `EventEmitter`.
  at: class Download extends EventEmitter {}
- Prefer `EventTarget` over `EventEmitter`.
  at: const bus = new EventEmitter();

## [unicorn/prefer-export-from](../docs/lint/rules/unicorn/prefer-export-from.md)

- Prefer re-exporting directly from the source module.
  at: import { parse } from "./parser.js";
- Prefer re-exporting directly from the source module.
  at: import Button from "./button.js";
- Prefer re-exporting directly from the source module.
  at: import * as icons from "./icons.js";

## [unicorn/prefer-global-this](../docs/lint/rules/unicorn/prefer-global-this.md)

- Prefer `globalThis` over environment-specific global aliases like `window`, `self`, and `global`.
  at: global.cache = new Map();
- Prefer `globalThis` over environment-specific global aliases like `window`, `self`, and `global`.
  at: window.setTimeout(refresh, 1000);
- Prefer `globalThis` over environment-specific global aliases like `window`, `self`, and `global`.
  at: if (typeof window !== "undefined") {
- Prefer `globalThis` over environment-specific global aliases like `window`, `self`, and `global`.
  at: window.addEventListener("click", close);

## [unicorn/prefer-import-meta-properties](../docs/lint/rules/unicorn/prefer-import-meta-properties.md)

- Do not construct filename using `fileURLToPath()`.
  at: const filename = fileURLToPath(import.meta.url);
- Do not construct dirname.
  at: const dirname = path.dirname(filename);
- Do not construct dirname.
  at: const dirname = fileURLToPath(new URL(".", import.meta.url));

## [unicorn/prefer-includes](../docs/lint/rules/unicorn/prefer-includes.md)

- Prefer `includes()` over `indexOf()` when checking for existence or non-existence.
  at: if (tags.indexOf("draft") !== -1) {
- Prefer `includes()` over `indexOf()` when checking for existence or non-existence.
  at: if (email.indexOf("@") < 0) {

## [unicorn/prefer-keyboard-event-key](../docs/lint/rules/unicorn/prefer-keyboard-event-key.md)

- Use `.key` instead of `.keyCode`
  at: if (event.keyCode === 13) {
- Use `.key` instead of `.which`
  at: dialog.addEventListener("keyup", ({ which }) => {

## [unicorn/prefer-logical-operator-over-ternary](../docs/lint/rules/unicorn/prefer-logical-operator-over-ternary.md)

- Prefer using a logical operator over a ternary.
  at: const name = user.name ? user.name : "Anonymous";
- Prefer using a logical operator over a ternary.
  at: const port = !config.port ? 3000 : config.port;

## [unicorn/prefer-math-min-max](../docs/lint/rules/unicorn/prefer-math-min-max.md)

- Prefer `Math.min()` and `Math.max()` over ternaries for simple comparisons.
  at: const width = size > 100 ? 100 : size;
- Prefer `Math.min()` and `Math.max()` over ternaries for simple comparisons.
  at: const volume = level < 0 ? 0 : level;

## [unicorn/prefer-math-trunc](../docs/lint/rules/unicorn/prefer-math-trunc.md)

- Prefer `Math.trunc()` over instead of `| 0`.
  at: const seconds = (elapsed / 1000) | 0;
- Prefer `Math.trunc()` over instead of `~ 0`.
  at: const page = ~~(index / pageSize);
- Prefer `Math.trunc()` over instead of `>>= 0`.
  at: total >>= 0;

## [unicorn/prefer-modern-dom-apis](../docs/lint/rules/unicorn/prefer-modern-dom-apis.md)

- Prefer using `before` over `insertBefore`.
  at: list.insertBefore(item, marker);
- Prefer using `replaceWith` over `replaceChild`.
  at: list.replaceChild(item, placeholder);
- Prefer using `append` over `insertAdjacentText`.
  at: heading.insertAdjacentText("beforeend", "!");
- Prefer using `after` over `insertAdjacentElement`.
  at: heading.insertAdjacentElement("afterend", note);

## [unicorn/prefer-modern-math-apis](../docs/lint/rules/unicorn/prefer-modern-math-apis.md)

- Prefer `Math.log10(x)` over `Math.log(value) * Math.LOG10E`
  at: const digits = Math.log(value) * Math.LOG10E;
- Prefer `Math.log2(x)` over `Math.log(value) / Math.LN2`
  at: const bits = Math.log(value) / Math.LN2;
- Prefer `Math.hypot(…)` over alternatives
  at: const distance = Math.sqrt(dx * dx + dy ** 2);
- Prefer `Math.abs(x)` over alternatives
  at: const size = Math.sqrt(delta * delta);

## [unicorn/prefer-module](../docs/lint/rules/unicorn/prefer-module.md)

- Do not use "use strict" directive.
  at: "use strict";
- Do not use `require`.
  at: const path = require("path");
- Do not use `module`.
  at: module.exports = path.join(__dirname, "config.json");
- Do not use `__dirname`.
  at: module.exports = path.join(__dirname, "config.json");

## [unicorn/prefer-native-coercion-functions](../docs/lint/rules/unicorn/prefer-native-coercion-functions.md)

- The function is equivalent to `Number`. Call `Number` directly.
  at: const ids = rows.map(id => Number(id));
- The arrow function in the callback of the array is equivalent to `Boolean`. Replace the callback with `Boolean`.
  at: const names = users.map(user => user.name).filter(name => name);
- The function is equivalent to `String`. Call `String` directly.
  at: function toText(value) {

## [unicorn/prefer-negative-index](../docs/lint/rules/unicorn/prefer-negative-index.md)

- Prefer negative index over `.length - index` when possible.
  at: const lastTwo = items.slice(items.length - 2);
- Prefer negative index over `.length - index` when possible.
  at: const last = items.at(items.length - 1);
- Prefer negative index over `.length - index` when possible.
  at: queue.splice(queue.length - 1, 1);
- Prefer negative index over `.length - index` when possible.
  at: const rest = Array.prototype.slice.call(list, list.length - 2);

## [unicorn/prefer-node-protocol](../docs/lint/rules/unicorn/prefer-node-protocol.md)

- Prefer using the `node:` protocol when importing Node.js built-in modules.
  at: import fs from "fs";
- Prefer using the `node:` protocol when importing Node.js built-in modules.
  at: import { readFile } from "fs/promises";
- Prefer using the `node:` protocol when importing Node.js built-in modules.
  at: export { EventEmitter } from "events";
- Prefer using the `node:` protocol when importing Node.js built-in modules.
  at: const os = await import("os");

## [unicorn/prefer-number-coercion](../docs/lint/rules/unicorn/prefer-number-coercion.md)

- Prefer `Number(input.value)`.
  at: const price = parseFloat(input.value);
- Prefer `Math.trunc(Number(form.quantity))`.
  at: const quantity = Number.parseInt(form.quantity, 10);

## [unicorn/prefer-number-properties](../docs/lint/rules/unicorn/prefer-number-properties.md)

- Use `Number.parseInt` instead of the global `parseInt`
  at: const width = parseInt(style.width, 10);
- Use `Number.isNaN` instead of the global `isNaN`
  at: if (isNaN(width)) {
- Use `Number.NaN` instead of the global `NaN`
  at: reset(NaN);
- Use `Number.isFinite` instead of the global `isFinite`
  at: const isValid = window.isFinite(width);
- Use `Number.Infinity` instead of the global `Infinity`
  at: let lowest = Infinity;

## [unicorn/prefer-object-from-entries](../docs/lint/rules/unicorn/prefer-object-from-entries.md)

- Prefer `Object.fromEntries` over manual object construction from entries.
  at: const byId = users.reduce((result, user) => ({ ...result, [user.id]: user }), {});
- Prefer `Object.fromEntries` over manual object construction from entries.
  at: const ages = users.reduce((result, user) => Object.assign(result, { [user.name]: user.age }), {});
- Prefer `Object.fromEntries` over manual object construction from entries.
  at: const query = _.fromPairs(pairs);
- Prefer `Object.fromEntries` over manual object construction from entries.
  at: const query = utils.toObject(pairs);

## [unicorn/prefer-optional-catch-binding](../docs/lint/rules/unicorn/prefer-optional-catch-binding.md)

- Prefer omitting the catch binding parameter if it is unused
  at: } catch (error) {
- Prefer omitting the catch binding parameter if it is unused
  at: } catch ({ message }) {

## [unicorn/prefer-prototype-methods](../docs/lint/rules/unicorn/prefer-prototype-methods.md)

- Prefer using `Array.prototype.slice`.
  at: const links = [].slice.call(document.links);
- Prefer using `Object.prototype.hasOwnProperty`.
  at: const isOwn = {}.hasOwnProperty.call(user, "name");
- Prefer using `Array.prototype.at`.
  at: const first = Reflect.apply([].at, items, [0]);

## [unicorn/prefer-query-selector](../docs/lint/rules/unicorn/prefer-query-selector.md)

- Prefer `.querySelector()` over `.getElementById()`.
  at: const menu = document.getElementById("menu");
- Prefer `.querySelectorAll()` over `.getElementsByClassName()`.
  at: const items = menu.getElementsByClassName("item active");
- Prefer `.querySelectorAll()` over `.getElementsByTagName()`.
  at: const links = menu.getElementsByTagName("a");
- Prefer `.querySelectorAll()` over `.getElementsByName()`.
  at: const emails = document.getElementsByName("email");

## [unicorn/prefer-reflect-apply](../docs/lint/rules/unicorn/prefer-reflect-apply.md)

- Prefer `Reflect.apply()` over `Function#apply()`.
  at: return handler.apply(this, arguments);
- Prefer `Reflect.apply()` over `Function#apply()`.
  at: Function.prototype.apply.call(handler, null, [event]);

## [unicorn/prefer-regexp-test](../docs/lint/rules/unicorn/prefer-regexp-test.md)

- Prefer `RegExp#test()` over `String#match()` and `RegExp#exec()`.
  at: if (email.match(/@/)) {
- Prefer `RegExp#test()` over `String#match()` and `RegExp#exec()`.
  at: const isHex = Boolean(/^[0-9a-f]+$/i.exec(color));
- Prefer `RegExp#test()` over `String#match()` and `RegExp#exec()`.
  at: const label = !name.match(/\S/) ? "(empty)" : name;

## [unicorn/prefer-response-static-json](../docs/lint/rules/unicorn/prefer-response-static-json.md)

- Prefer using `Response.json(…)` over `JSON.stringify()`.
  at: "/user": () => new Response(JSON.stringify({ name: "Ada" })),
- Prefer using `Response.json(…)` over `JSON.stringify()`.
  at: "/missing": () => new Response(JSON.stringify({ error: "not found" }), { status: 404 }),

## [unicorn/prefer-set-has](../docs/lint/rules/unicorn/prefer-set-has.md)

- should be a `Set`, and use `.has()` to check existence or non-existence.
  at: const blocked = ["admin", "root", "system"];

## [unicorn/prefer-set-size](../docs/lint/rules/unicorn/prefer-set-size.md)

- Use `Set#size` instead of converting a `Set` to an array and using its `length` property.
  at: const uniqueCount = [...new Set(tags)].length;
- Use `Set#size` instead of converting a `Set` to an array and using its `length` property.
  at: console.log(Array.from(visitors).length);

## [unicorn/prefer-single-call](../docs/lint/rules/unicorn/prefer-single-call.md)

- Do not call `Array#push()` multiple times.
  at: errors.push("email is not valid");
- Do not call `Array#unshift()` multiple times.
  at: queue.unshift(first);
- Do not call `Element#classList.add()` multiple times.
  at: button.classList.add("large");
- Do not call `importScripts()` multiple times.
  at: importScripts("worker-utils.js");
- Do not call `Array#push()` multiple times.
  at: readable.push(body);

## [unicorn/prefer-spread](../docs/lint/rules/unicorn/prefer-spread.md)

- Prefer the spread operator (`...`) over Array.from()
  at: const links = Array.from(document.querySelectorAll("a"));
- Prefer the spread operator (`...`) over array.slice()
  at: const copy = items.slice();
- Prefer the spread operator (`...`) over array.toSpliced()
  at: const sorted = scores.toSpliced().sort();
- Prefer the spread operator (`...`) over array.concat()
  at: const all = items.concat(more, last);

## [unicorn/prefer-string-raw](../docs/lint/rules/unicorn/prefer-string-raw.md)

- `String.raw` should be used to avoid escaping `\`.
  at: const logs = "C:\\Users\\ada\\logs";
- `String.raw` should be used to avoid escaping `\`.
  at: const version = new RegExp("\\d+\\.\\d+");

## [unicorn/prefer-string-replace-all](../docs/lint/rules/unicorn/prefer-string-replace-all.md)

- Prefer `String#replaceAll()` over `String#replace()` when using a regex with the global flag.
  at: const slug = title.replace(/\s+/g, "-");
- This pattern can be replaced with `.`.
  at: const path = name.replaceAll(/\./g, "/");

## [unicorn/prefer-string-slice](../docs/lint/rules/unicorn/prefer-string-slice.md)

- Prefer String#slice() over String#substring()
  at: const year = date.substring(0, 4);
- Prefer String#slice() over String#substr()
  at: const month = date.substr(5, 2); // 2 is a length

## [unicorn/prefer-string-starts-ends-with](../docs/lint/rules/unicorn/prefer-string-starts-ends-with.md)

- Prefer String#startsWith over a regex with a caret.
  at: const secure = /^https:/.test(url);
- Prefer String#endsWith over a regex with a dollar sign.
  at: const isScript = /\.js$/.test(file);

## [unicorn/prefer-string-trim-start-end](../docs/lint/rules/unicorn/prefer-string-trim-start-end.md)

- Prefer `trimStart` over `trimLeft`
  at: const command = input.trimLeft();
- Prefer `trimEnd` over `trimRight`
  at: const line = text.trimRight();

## [unicorn/prefer-structured-clone](../docs/lint/rules/unicorn/prefer-structured-clone.md)

- Use `structuredClone(…)` to create a deep clone.
  at: const draft = JSON.parse(JSON.stringify(settings));
- Use `structuredClone(…)` to create a deep clone.
  at: const backup = _.cloneDeep(settings);
- Use `structuredClone(…)` to create a deep clone.
  at: const draft = deepCopy(settings);

## [unicorn/prefer-ternary](../docs/lint/rules/unicorn/prefer-ternary.md)

- Prefer ternary expressions over simple `if-else` statements.
  at: if (user.isAdmin) {
- Prefer ternary expressions over simple `if-else` statements.
  at: if (retrying) {
- Prefer ternary expressions over simple `if-else` statements.
  at: if (cached) {

## [unicorn/prefer-top-level-await](../docs/lint/rules/unicorn/prefer-top-level-await.md)

- Prefer top-level await over using an async IIFE.
  at: (async () => {
- Prefer top-level await over using a promise chain.
  at: loadConfig().then(config => start(config));
- Prefer top-level await over an async function call.
  at: main();

## [unicorn/prefer-type-error](../docs/lint/rules/unicorn/prefer-type-error.md)

- Prefer throwing a `TypeError` over a generic `Error` after a type checking if-statement
  at: throw new Error("text must be a string");
- Prefer throwing a `TypeError` over a generic `Error` after a type checking if-statement
  at: throw new Error("times must be an integer");

## [unicorn/relative-url-style](../docs/lint/rules/unicorn/relative-url-style.md)

- Remove the `./` prefix from the relative URL.
  at: const logo = new URL("./logo.png", import.meta.url);
- Remove the `./` prefix from the relative URL.
  at: const icon = new URL(`./${name}.svg`, import.meta.url);
- Add a `./` prefix to the relative URL.
  at: const logo = new URL("logo.png", import.meta.url);

## [unicorn/require-array-join-separator](../docs/lint/rules/unicorn/require-array-join-separator.md)

- Enforce using the separator argument with Array#join()
  at: const header = columns.join();
- Enforce using the separator argument with Array#join()
  at: const names = Array.prototype.join.call(arguments);

## [unicorn/require-module-attributes](../docs/lint/rules/unicorn/require-module-attributes.md)

- import statement with empty attribute list is not allowed.
  at: import settings from "./settings.json" with {};
- export statement with empty attribute list is not allowed.
  at: export { version } from "./package.json" with {};
- import expression with empty attribute list is not allowed.
  at: const en = await import("./en.json", {});
- import expression with empty attribute list is not allowed.
  at: const de = await import("./de.json", { with: {} });

## [unicorn/require-module-specifiers](../docs/lint/rules/unicorn/require-module-specifiers.md)

- Empty import specifier is not allowed
  at: import {} from "./setup.js";
- Empty import specifier is not allowed
  at: import app, {} from "./app.js";
- Empty export specifier is not allowed
  at: export {};

## [unicorn/require-number-to-fixed-digits-argument](../docs/lint/rules/unicorn/require-number-to-fixed-digits-argument.md)

- Number method .toFixed() should have an argument
  at: const total = price.toFixed();

## [unicorn/require-post-message-target-origin](../docs/lint/rules/unicorn/require-post-message-target-origin.md)

- Missing the `targetOrigin` argument.
  at: window.parent.postMessage({ type: "ready" });
- Missing the `targetOrigin` argument.
  at: frame.contentWindow.postMessage(token);
- Missing the `targetOrigin` argument.
  at: worker.postMessage(image);

## [unicorn/switch-case-braces](../docs/lint/rules/unicorn/switch-case-braces.md)

- Missing braces in case clause.
  at: case "open":
- Missing braces in case clause.
  at: default:
- Unnecessary braces in case clause.
  at: case "open": {

## [unicorn/switch-case-break-position](../docs/lint/rules/unicorn/switch-case-break-position.md)

- Move `break` inside the block statement.
  at: break;

## [unicorn/text-encoding-identifier-case](../docs/lint/rules/unicorn/text-encoding-identifier-case.md)

- Prefer `utf8` over `UTF-8`.
  at: const text = await fs.readFile(file, "UTF-8");
- Prefer `ascii` over `ASCII`.
  at: const bytes = Buffer.from(name, "ASCII");
- Prefer `utf-8` over `utf8`.
  at: const decoder = new TextDecoder("utf8");
- Prefer `utf-8` over `utf8`.
  at: const head = <meta charset="utf8" />;
- Prefer `utf8` over `UTF-8`.
  at: const label = <span>UTF-8</span>;
- Prefer `utf-8` over `utf8`.
  at: const text = await fs.readFile(file, "utf8");

## [unicorn/throw-new-error](../docs/lint/rules/unicorn/throw-new-error.md)

- Require `new` when throwing an error.
  at: throw Error("Not found");
- Require `new` when throwing an error.
  at: throw errors.ValidationError("Name is required");
- Require `new` when throwing an error.
  at: const timeout = TypeError("Expected a number");
