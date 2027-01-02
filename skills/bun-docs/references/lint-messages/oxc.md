# Lint messages: oxc

Messages that bun lint reports for the examples on each rule page, with the line they point to.

## [oxc/approx-constant](../docs/lint/rules/oxc/approx-constant.md)

- Approximate value of `PI` found.
  at: return 3.14159 * radius * radius;
- Approximate value of `SQRT2` found.
  at: const diagonal = side * 1.4142;

## [oxc/bad-array-method-on-arguments](../docs/lint/rules/oxc/bad-array-method-on-arguments.md)

- Bad array method on `arguments`.
  at: return arguments.reduce((sum, price) => sum + price, 0);

## [oxc/bad-bitwise-operator](../docs/lint/rules/oxc/bad-bitwise-operator.md)

- Bad bitwise operator
  at: const city = user & user.city;
- Bad bitwise operator
  at: const label = title | "Untitled";
- Bad bitwise operator
  at: options |= {};
- Bad bitwise operator
  at: const mode = flags | Mode.Write;

## [oxc/bad-char-at-comparison](../docs/lint/rules/oxc/bad-char-at-comparison.md)

- Invalid character comparison
  at: if (path.charAt(0) === "./") {
- Invalid character comparison
  at: if (prefix[0] === "ht") {

## [oxc/bad-comparison-sequence](../docs/lint/rules/oxc/bad-comparison-sequence.md)

- Bad comparison sequence
  at: if (min < value < max) {
- Bad comparison sequence
  at: const allEqual = width === height === depth;

## [oxc/bad-match-all-arg](../docs/lint/rules/oxc/bad-match-all-arg.md)

- Global flag (g) is missing in the regular expression supplied to the `matchAll` method.
  at: const words = [...text.matchAll(/\w+/)];
- Global flag (g) is missing in the regular expression supplied to the `matchAll` method.
  at: for (const match of text.matchAll(tag)) {

## [oxc/bad-min-max-func](../docs/lint/rules/oxc/bad-min-max-func.md)

- Math.min and Math.max combination leads to constant result
  at: const percent = Math.min(Math.max(input, 100), 0);
- Math.min and Math.max combination leads to constant result
  at: const channel = Math.max(255, Math.min(0, red));

## [oxc/bad-object-literal-comparison](../docs/lint/rules/oxc/bad-object-literal-comparison.md)

- Unexpected array literal comparison.
  at: if (items === []) {
- Unexpected object literal comparison.
  at: if (filters !== {}) {

## [oxc/bad-replace-all-arg](../docs/lint/rules/oxc/bad-replace-all-arg.md)

- Global flag (g) is missing in the regular expression supplied to the `replaceAll` method.
  at: const slug = title.replaceAll(/\s+/, "-");
- Global flag (g) is missing in the regular expression supplied to the `replaceAll` method.
  at: const masked = cardNumber.replaceAll(digits, "*");

## [oxc/branches-sharing-code](../docs/lint/rules/oxc/branches-sharing-code.md)

- All `if` blocks contain the same code at the end
  at: if (user.isAdmin) {
- All `if` blocks contain the same code at the start
  at: if (format === "json") {

## [oxc/const-comparisons](../docs/lint/rules/oxc/const-comparisons.md)

- Unexpected constant comparison
  at: if (age > 65 && age < 18) {
- Left-hand side of `&&` operator has no effect.
  at: if (status >= 400 && status >= 500) {
- This comparison will always evaluate to false
  at: while (index < index) {
- Both sides of the logical operator are the same
  at: const ready = loaded && loaded;
- Unexpected constant comparison
  at: const known = role === "admin" || role !== "admin";

## [oxc/double-comparisons](../docs/lint/rules/oxc/double-comparisons.md)

- Unexpected double comparisons.
  at: if (stock === minimum || stock < minimum) {
- Unexpected double comparisons.
  at: const changed = before < after || before > after;

## [oxc/erasing-op](../docs/lint/rules/oxc/erasing-op.md)

- Unexpected erasing operation. This expression will always evaluate to zero.
  at: const tax = price * 0;
- Unexpected erasing operation. This expression will always evaluate to zero.
  at: const masked = flags & 0;
- Unexpected erasing operation. This expression will always evaluate to zero.
  at: const ratio = 0 / total;

## [oxc/misrefactored-assign-op](../docs/lint/rules/oxc/misrefactored-assign-op.md)

- Misrefactored assign op. Variable appears on both sides of an assignment operation
  at: total += total + price;
- Misrefactored assign op. Variable appears on both sides of an assignment operation
  at: scale *= 2 * scale;
- Misrefactored assign op. Variable appears on both sides of an assignment operation
  at: cart.remaining -= cart.remaining - used;

## [oxc/missing-throw](../docs/lint/rules/oxc/missing-throw.md)

- Missing throw
  at: new Error("age must not be negative");

## [oxc/no-accumulating-spread](../docs/lint/rules/oxc/no-accumulating-spread.md)

- Do not spread accumulators in Array.prototype.reduce()
  at: const names = users.reduce((result, user) => [...result, user.name], []);
- Do not spread accumulators in Array.prototype.reduce()
  at: const byId = users.reduce((result, user) => ({ ...result, [user.id]: user }), {});
- Do not spread accumulators in loops
  at: let active = [];

## [oxc/no-async-await](../docs/lint/rules/oxc/no-async-await.md)

- async is not allowed
  at: async function loadUser(id) {
- async is not allowed
  at: const refresh = async () => {
- async is not allowed
  at: async save() {}

## [oxc/no-async-endpoint-handlers](../docs/lint/rules/oxc/no-async-endpoint-handlers.md)

- Express endpoint handler for `/users/:id` should not be `async`.
  at: app.get("/users/:id", async (req, res) => {
- Express endpoint handler for `/users` should not be `async`.
  at: async function listUsers(req, res) {
- Express endpoint handler for `/users` should not be `async`.
  at: const listUsers = async (req, res) => {

## [oxc/no-barrel-file](../docs/lint/rules/oxc/no-barrel-file.md)

- Barrel file detected, 4 modules are loaded which exceeds the threshold of 3.
  at: export * from "./users.js";

## [oxc/no-const-enum](../docs/lint/rules/oxc/no-const-enum.md)

- Unexpected const enum
  at: export const enum Status {

## [oxc/no-map-spread](../docs/lint/rules/oxc/no-map-spread.md)

- Spreading to modify object properties in `map` calls is inefficient
  at: return tasks.map(task => ({ ...task, done: false }));
- Spreading to modify array elements in `map` calls is inefficient
  at: const rows = readRows().map(row => [...row, total(row)]);
- Spreading to modify object properties in `map` calls is inefficient
  at: const drafts = tasks.map(task => ({ ...task, done: false }));
- Spreading to modify object properties in `map` calls is inefficient
  at: return tasks.map(task => ({ ...task, done: true }));

## [oxc/no-optional-chaining](../docs/lint/rules/oxc/no-optional-chaining.md)

- Optional chaining is not allowed.
  at: const city = user?.address?.city;
- Optional chaining is not allowed.
  at: const first = items?.[0];
- Optional chaining is not allowed.
  at: onSave?.(first);
- Optional chaining is not allowed.
  at: const city = user?.address;

## [oxc/no-rest-spread-properties](../docs/lint/rules/oxc/no-rest-spread-properties.md)

- object spread property are not allowed.
  at: const updated = { ...user, name: "Ada" };
- object rest property are not allowed.
  at: const { password, ...profile } = user;
- object spread property are not allowed. Use Object.assign(), we ship ES2017.
  at: const updated = { ...user, name: "Ada" };

## [oxc/no-this-in-exported-function](../docs/lint/rules/oxc/no-this-in-exported-function.md)

- `this` should not be used in exported functions
  at: this.items.push(item);
- `this` should not be used in exported functions
  at: return () => this.items.push(item);

## [oxc/number-arg-out-of-range](../docs/lint/rules/oxc/number-arg-out-of-range.md)

- Radix or precision arguments of number-related functions should not exceed the limit
  at: const binary = count.toString(1);
- Radix or precision arguments of number-related functions should not exceed the limit
  at: const price = total.toFixed(101);
- Radix or precision arguments of number-related functions should not exceed the limit
  at: const rounded = total.toPrecision(0);
- Radix or precision arguments of number-related functions should not exceed the limit
  at: const exact = total.toFixed(30);

## [oxc/only-used-in-recursion](../docs/lint/rules/oxc/only-used-in-recursion.md)

- Parameter `depth` is only used in recursive calls
  at: function countNodes(node, depth) {
- Parameter `theme` is only used in recursive calls
  at: function Tree({ nodes, theme }) {

## [oxc/uninvoked-array-callback](../docs/lint/rules/oxc/uninvoked-array-callback.md)

- Uninvoked array callback
  at: const scores = new Array(5).map(() => 0);
- Uninvoked array callback
  at: new Array(3).forEach(function () {
