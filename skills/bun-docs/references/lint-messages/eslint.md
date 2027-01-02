# Lint messages: eslint

Messages that bun lint reports for the examples on each rule page, with the line they point to.

## [accessor-pairs](../docs/lint/rules/eslint/accessor-pairs.md)

- Getter is not present for setter `name`.
  at: set name(value) {
- Getter is not present in property descriptor.
  at: Object.defineProperty(user, "name", {
- Setter is not present for getter `version`.
  at: get version() {
- Getter is not present for type setter `name`.
  at: set name(value: string);

## [array-callback-return](../docs/lint/rules/eslint/array-callback-return.md)

- Array.prototype.map() expects a return value from arrow function.
  at: const names = users.map(user => {
- Array.prototype.filter() expects a value to be returned at the end of arrow function.
  at: const adults = users.filter(user => {
- Array.prototype.forEach() expects no useless return value from arrow function.
  at: users.forEach(user => save(user));

## [arrow-body-style](../docs/lint/rules/eslint/arrow-body-style.md)

- Unexpected block statement surrounding arrow body; move the returned value immediately after the `=>`.
  at: const double = items.map(item => {
- Expected block statement surrounding arrow body.
  at: const double = items.map(item => item * 2);
- Unexpected block statement surrounding arrow body.
  at: const logged = items.map(item => {
- Expected block statement surrounding arrow body.
  at: const toPoint = item => ({ x: item.left, y: item.top });

## [block-scoped-var](../docs/lint/rules/eslint/block-scoped-var.md)

- `prefix` declared on line 3 column 9 is used outside of binding context.
  at: return prefix + user.name; // "undefinedAda" for everyone else
- `i` declared on line 2 column 12 is used outside of binding context.
  at: return i;

## [callback-return](../docs/lint/rules/eslint/callback-return.md)

- Expected return with your callback function.
  at: callback(err);
- Expected return with your callback function.
  at: response.send(401);

## [camelcase](../docs/lint/rules/eslint/camelcase.md)

- Identifier `first_name` is not in camel case.
  at: const first_name = "Ada";
- Identifier `full_name` is not in camel case.
  at: function full_name(user) {
- Identifier `display_name` is not in camel case.
  at: return { display_name: user.first + " " + user.last };
- Identifier `user_id` is not in camel case.
  at: const { id: user_id } = await response.json();
- Identifier `user_id` is not in camel case.
  at: const key = "user:" + user_id;
- Identifier `unstable_cache` is not in camel case.
  at: export const cache = unstable_cache;

## [capitalized-comments](../docs/lint/rules/eslint/capitalized-comments.md)

- Comments should not begin with a lowercase character.
  at: // retry once, then give up
- Comments should not begin with an uppercase character.
  at: // Retry once, then give up
- Comments should not begin with a lowercase character.
  at: // webpack splits the bundle here

## [class-methods-use-this](../docs/lint/rules/eslint/class-methods-use-this.md)

- Expected `this` to be used by class method `formatPrice`.
  at: formatPrice(cents) {
- Expected `this` to be used by class method `prefix`.
  at: private prefix() {

## [complexity](../docs/lint/rules/eslint/complexity.md)

- Function `shipping` has a complexity of 4. Maximum allowed is 3.
  at: function shipping(order) {
- Function `label` has a complexity of 4. Maximum allowed is 3.
  at: function label(status) {

## [consistent-return](../docs/lint/rules/eslint/consistent-return.md)

- Function `findUser` expected no return value.
  at: return users.get(id);
- Expected to return a value at the end of function `discount`.
  at: function discount(order) {

## [consistent-this](../docs/lint/rules/eslint/consistent-this.md)

- Unexpected alias `self` for `this`.
  at: const self = this;
- Designated alias `that` is not assigned to `this`.
  at: const that = document.body;

## [constructor-super](../docs/lint/rules/eslint/constructor-super.md)

- Expected to call `super()`.
  at: constructor(name) {
- Lacked a call of `super()` in some code paths.
  at: constructor(name) {
- Unexpected duplicate `super()`.
  at: super(name.trim());
- Unexpected `super()` because `super` is not a constructor.
  at: super();

## [curly](../docs/lint/rules/eslint/curly.md)

- Expected { after `if` condition.
  at: if (!user) redirect("/login");
- Expected { after `for-of`.
  at: for (const item of items) total += item.price;
- Unnecessary { after `if` condition.
  at: if (!user) {
- Expected { after `if` condition.
  at: redirect("/activate");
- Expected { after `if` condition.
  at: save({
- Expected { after `else`.
  at: deny(user);

## [default-case](../docs/lint/rules/eslint/default-case.md)

- Expected a default case.
  at: switch (status) {

## [default-case-last](../docs/lint/rules/eslint/default-case-last.md)

- Default clause should be the last clause.
  at: default:

## [default-param-last](../docs/lint/rules/eslint/default-param-last.md)

- Default parameters should be last.
  at: function createUser(role = "member", name) {

## [dot-notation](../docs/lint/rules/eslint/dot-notation.md)

- [`name`] is better written in dot notation.
  at: const name = user["name"];
- .class is a syntax error.
  at: const kind = node.class;
- [`name`] is better written in dot notation.
  at: const firstName = row["name"];

## [eqeqeq](../docs/lint/rules/eslint/eqeqeq.md)

- Expected `===` and instead saw `==`.
  at: if (count == 0) {
- Expected `===` and instead saw `==`.
  at: if (value == other) {

## [for-direction](../docs/lint/rules/eslint/for-direction.md)

- The update clause in this loop moves the variable in the wrong direction.
  at: for (let i = 0; i < items.length; i--) {
- The update clause in this loop moves the variable in the wrong direction.
  at: for (let i = items.length - 1; i >= 0; i += 1) {

## [func-name-matching](../docs/lint/rules/eslint/func-name-matching.md)

- Function name `fetchUser` should match variable name `loadUser`.
  at: const loadUser = function fetchUser(id) {
- Function name `destroy` should match property name `remove`.
  at: api.remove = function destroy(id) {};
- Function name `save` should match property name `onSave`.
  at: onSave: function save() {},
- Function name `loadUser` should not match variable name `loadUser`.
  at: const loadUser = function loadUser(id) {};
- Function name `save` should match property name `value`.
  at: value: function save() {},
- Function name `createServer` should match property name `exports`.
  at: module.exports = function createServer() {};

## [func-names](../docs/lint/rules/eslint/func-names.md)

- Unexpected unnamed function.
  at: button.addEventListener("click", function () {
- Unexpected unnamed function.
  at: export default function () {
- Unexpected unnamed function.
  at: const save = function () {};
- Unexpected unnamed method `close`.
  at: close: function () {},
- Unexpected unnamed function.
  at: items.forEach(function (item) {
- Unexpected unnamed function.
  at: handlers.open = function () {};
- Unexpected named function `renderItem`.
  at: items.forEach(function renderItem(item) {

## [func-style](../docs/lint/rules/eslint/func-style.md)

- Expected a function expression.
  at: function formatName(user) {
- Expected a function declaration.
  at: const formatName = function (user) {
- Expected a function declaration.
  at: const initials = (user) => user.first[0] + user.last[0];
- Expected a function declaration.
  at: export const formatName = function (user) {

## [getter-return](../docs/lint/rules/eslint/getter-return.md)

- Expected to return a value in getter `fullName`.
  at: get fullName() {
- Expected getter `total` to always return a value.
  at: get total() {
- Expected to return a value in method `get`.
  at: get: function () {
- Expected to return a value in getter `token`.
  at: return;

## [global-require](../docs/lint/rules/eslint/global-require.md)

- Unexpected require().
  at: const fs = require("fs");
- Unexpected require().
  at: require("./trace");

## [grouped-accessor-pairs](../docs/lint/rules/eslint/grouped-accessor-pairs.md)

- Accessor pair getter `name` and setter `name` should be grouped.
  at: set name(value) {
- Expected getter `level` to be before setter `level`.
  at: get level() {
- Accessor pair getter `level` and setter `level` should be grouped.
  at: set level(value: number);

## [guard-for-in](../docs/lint/rules/eslint/guard-for-in.md)

- The body of a for-in should be wrapped in an if statement to filter unwanted properties from the prototype.
  at: for (const key in settings) {

## [handle-callback-err](../docs/lint/rules/eslint/handle-callback-err.md)

- Expected error to be handled.
  at: fs.readFile(path, "utf8", function (err, text) {
- Expected error to be handled.
  at: fs.readFile(path, "utf8", (error, text) => {
- Expected error to be handled.
  at: fs.unlink(path, (err) => {

## [id-blacklist](../docs/lint/rules/eslint/id-blacklist.md)

- Identifier `data` is restricted.
  at: const data = loadUser(id);
- Identifier `callback` is restricted.
  at: function save(user, callback) {}
- Identifier `data` is restricted.
  at: const response = { data: 1 };
- Identifier `data` is restricted.
  at: response.data = 2;

## [id-denylist](../docs/lint/rules/eslint/id-denylist.md)

- Identifier `data` is restricted.
  at: const data = loadUser(id);
- Identifier `callback` is restricted.
  at: function save(user, callback) {}
- Identifier `data` is restricted.
  at: const response = { data: 1 };
- Identifier `data` is restricted.
  at: response.data = 2;
- Identifier `data` is restricted.
  at: function render(data) {
- Identifier `data` is restricted.
  at: return data.title;
- Identifier `#data` is restricted.
  at: #data = new Map();

## [id-length](../docs/lint/rules/eslint/id-length.md)

- Identifier name `n` is too short (< 2).
  at: const n = items.length;
- Identifier name `x` is too short (< 2).
  at: const prices = items.map((x) => x.price);
- Identifier name `e` is too short (< 2).
  at: } catch (e) {
- Identifier name `y` is too short (< 2).
  at: const point = { y: 0 };
- Identifier name `numberOfItemsInTheShoppingCart` is too long (> 20).
  at: const numberOfItemsInTheShoppingCart = cart.items.length;
- Identifier name `p` is too short (< 2).
  at: const p = { x: 0, y: 0 };
- Identifier name `x` is too short (< 2).
  at: x = 0;

## [id-match](../docs/lint/rules/eslint/id-match.md)

- Identifier `user_name` does not match the pattern `^[^_]+$`.
  at: const user_name = "Ada";
- Identifier `load_user` does not match the pattern `^[^_]+$`.
  at: function load_user(user_id) {}
- Identifier `user_id` does not match the pattern `^[^_]+$`.
  at: function load_user(user_id) {}
- Identifier `first_name` does not match the pattern `^[^_]+$`.
  at: const user = { first_name: "Ada" };
- Identifier `last_name` does not match the pattern `^[^_]+$`.
  at: user.last_name = "Lovelace";
- Identifier `full_name` does not match the pattern `^[^_]+$`.
  at: full_name() {}
- Identifier `first_name` does not match the pattern `^[^_]+$`.
  at: first_name = "Ada";
- Identifier `legacy_mode` does not match the pattern `^[^_]+$`.
  at: if (legacy_mode) {
- Identifier `legacy_mode` does not match the pattern `^[^_]+$`.
  at: const legacy_mode = true;
- Identifier `user_id` does not match the pattern `^[^_]+$`.
  at: const { user_id } = row;
- Identifier `owner_id` does not match the pattern `^[^_]+$`.
  at: const { user_id: owner_id } = row;

## [init-declarations](../docs/lint/rules/eslint/init-declarations.md)

- Variable `total` should be initialized on declaration.
  at: let total;
- Variable `count` should not be initialized on declaration.
  at: let count = 0;
- Variable `i` should not be initialized on declaration.
  at: for (let i = 0; i < 3; i++) {
- Variable `item` should not be initialized on declaration.
  at: for (let item of cart.items) {

## [logical-assignment-operators](../docs/lint/rules/eslint/logical-assignment-operators.md)

- Assignment (=) can be replaced with operator assignment (||=).
  at: options = options || {};
- Assignment (=) can be replaced with operator assignment (??=).
  at: cache = cache ?? new Map();
- Assignment (=) can be replaced with operator assignment (&&=).
  at: enabled = enabled && isReady();
- Logical expression can be replaced with an assignment (||=).
  at: title || (title = "Untitled");
- Assignment (=) can be replaced with operator assignment (||=).
  at: user.name = user.name || "guest";
- Unexpected logical operator assignment (||=) shorthand.
  at: options ||= {};
- `if` statement can be replaced with a logical operator assignment with operator ||=.
  at: if (!title) {
- `if` statement can be replaced with a logical operator assignment with operator ??=.
  at: if (cache == null) cache = new Map();

## [max-classes-per-file](../docs/lint/rules/eslint/max-classes-per-file.md)

- File has too many classes (2). Maximum allowed is 1.
  at: class User {}
- File has too many classes (3). Maximum allowed is 2.
  at: class User {}

## [max-depth](../docs/lint/rules/eslint/max-depth.md)

- Blocks are nested too deeply (3). Maximum allowed is 2.
  at: if (user.email) {

## [max-lines](../docs/lint/rules/eslint/max-lines.md)

- File has too many lines (7). Maximum allowed is 4.
  at: console.log(text.split("\n").length);

## [max-lines-per-function](../docs/lint/rules/eslint/max-lines-per-function.md)

- Function `checkout` has too many lines (7). Maximum allowed is 5.
  at: function checkout(cart) {
- Function `greet` has too many lines (5). Maximum allowed is 3.
  at: function greet(user) {
- Function has too many lines (4). Maximum allowed is 2.
  at: (function () {

## [max-nested-callbacks](../docs/lint/rules/eslint/max-nested-callbacks.md)

- Too many nested callbacks (3). Maximum allowed is 2.
  at: db.query("select 1", (rows) => {
- Too many nested callbacks (2). Maximum allowed is 1.
  at: return new Promise((resolve) => {

## [max-params](../docs/lint/rules/eslint/max-params.md)

- Function `createUser` has too many parameters (4). Maximum allowed is 3.
  at: function createUser(name, email, role, team) {
- Function `onClick` has too many parameters (3). Maximum allowed is 2.
  at: function onClick(this: HTMLButtonElement, event: Event, target: Element) {}
- Function `onClick` has too many parameters (3). Maximum allowed is 2.
  at: function onClick(this: void, event: Event, target: Element) {}

## [max-statements](../docs/lint/rules/eslint/max-statements.md)

- Function `register` has too many statements (4). Maximum allowed is 3.
  at: function register(form) {
- Function `log` has too many statements (3). Maximum allowed is 2.
  at: function log(message) {
- Function `start` has too many statements (3). Maximum allowed is 2.
  at: function start() {

## [new-cap](../docs/lint/rules/eslint/new-cap.md)

- A constructor name should not start with a lowercase letter.
  at: const user = new person("Ada");
- A function with a name starting with an uppercase letter should only be used as a constructor.
  at: const team = Team("core");
- A function with a name starting with an uppercase letter should only be used as a constructor.
  at: const router = express.Router();

## [no-alert](../docs/lint/rules/eslint/no-alert.md)

- Unexpected alert.
  at: alert("Saved");
- Unexpected confirm.
  at: if (window.confirm("Delete this file?")) {

## [no-array-constructor](../docs/lint/rules/eslint/no-array-constructor.md)

- The array literal notation [] is preferable.
  at: const empty = new Array();
- The array literal notation [] is preferable.
  at: const sizes = Array(10, 20, 30);

## [no-async-promise-executor](../docs/lint/rules/eslint/no-async-promise-executor.md)

- Promise executor functions should not be async.
  at: const user = new Promise(async (resolve) => {

## [no-await-in-loop](../docs/lint/rules/eslint/no-await-in-loop.md)

- Unexpected `await` inside a loop.
  at: pages.push(await fetch(url));

## [no-bitwise](../docs/lint/rules/eslint/no-bitwise.md)

- Unexpected use of `&`.
  at: if (user.active & user.verified) {
- Unexpected use of `|`.
  at: const odd = price | 1;

## [no-buffer-constructor](../docs/lint/rules/eslint/no-buffer-constructor.md)

- new Buffer() is deprecated. Use Buffer.from(), Buffer.alloc(), or Buffer.allocUnsafe() instead.
  at: const header = new Buffer(16);
- Buffer() is deprecated. Use Buffer.from(), Buffer.alloc(), or Buffer.allocUnsafe() instead.
  at: const name = Buffer("Ada", "utf8");

## [no-caller](../docs/lint/rules/eslint/no-caller.md)

- Avoid arguments.callee.
  at: return n <= 1 ? 1 : n * arguments.callee(n - 1);

## [no-case-declarations](../docs/lint/rules/eslint/no-case-declarations.md)

- Unexpected lexical declaration in case block.
  at: const item = action.item;

## [no-catch-shadow](../docs/lint/rules/eslint/no-catch-shadow.md)

- Value of `error` may be overwritten in IE 8 and earlier.
  at: } catch (error) {

## [no-class-assign](../docs/lint/rules/eslint/no-class-assign.md)

- `Logger` is a class.
  at: Logger = createLogger();

## [no-compare-neg-zero](../docs/lint/rules/eslint/no-compare-neg-zero.md)

- Do not use the `===` operator to compare against -0.
  at: if (offset === -0) {
- Do not use the `>=` operator to compare against -0.
  at: const isForward = speed >= -0;

## [no-cond-assign](../docs/lint/rules/eslint/no-cond-assign.md)

- Expected a conditional expression and instead saw an assignment.
  at: if (user.role = "admin") {
- Unexpected assignment within a `while` statement.
  at: while ((match = pattern.exec(text)) !== null) {
- Expected a conditional expression and instead saw an assignment.
  at: const label = (current = next()) ? current.name : "none";

## [no-console](../docs/lint/rules/eslint/no-console.md)

- Unexpected console statement.
  at: console.log("loaded", items.length);
- Unexpected console statement.
  at: items.forEach(console.warn);
- Unexpected console statement. Only these console methods are allowed: warn, error.
  at: console.log("saved");

## [no-const-assign](../docs/lint/rules/eslint/no-const-assign.md)

- `retries` is constant.
  at: retries += 1;
- `retries` is constant.
  at: retries = 0;

## [no-constant-binary-expression](../docs/lint/rules/eslint/no-constant-binary-expression.md)

- Unexpected constant nullishness on the left-hand side of a `??` expression.
  at: const label = "Hello, " + user.name ?? "guest";
- Unexpected comparison to newly constructed object. These two values can never be equal.
  at: if (items === []) {
- Unexpected constant binary expression. Compares constantly with the right-hand side of the `===`.
  at: const isMissing = !user.email === undefined;
- Unexpected constant truthiness on the left-hand side of a `&&` expression.
  at: const page = <main>{false && <DebugPanel />}</main>;
- Unexpected constant relational comparison. Both sides of the `>` are literal values.
  at: const isLarge = 1024 > 4096;

## [no-constant-condition](../docs/lint/rules/eslint/no-constant-condition.md)

- Unexpected constant condition.
  at: if (role === "admin" || "owner") {
- Unexpected constant condition.
  at: const title = "" ? "Draft" : "Published";
- Unexpected constant condition.
  at: while (true) {
- Unexpected constant condition.
  at: while (1) {
- Unexpected constant condition.
  at: } while (true);

## [no-constructor-return](../docs/lint/rules/eslint/no-constructor-return.md)

- Unexpected return statement in constructor.
  at: return cache.get(url);

## [no-continue](../docs/lint/rules/eslint/no-continue.md)

- Unexpected use of continue statement.
  at: continue;

## [no-control-regex](../docs/lint/rules/eslint/no-control-regex.md)

- Unexpected control character(s) in regular expression: \x0a.
  at: const lineBreak = /\x0A/;
- Unexpected control character(s) in regular expression: \x1f.
  at: const separator = new RegExp("\x1F");
- Unexpected control character(s) in regular expression: \x0a.
  at: const lineBreak = new RegExp("\n");

## [no-debugger](../docs/lint/rules/eslint/no-debugger.md)

- Unexpected `debugger` statement.
  at: debugger;

## [no-delete-var](../docs/lint/rules/eslint/no-delete-var.md)

- Variables should not be deleted.
  at: delete session;

## [no-div-regex](../docs/lint/rules/eslint/no-div-regex.md)

- A regular expression literal can be confused with `/=`.
  at: const value = line.replace(/=\s*/, "");

## [no-dupe-args](../docs/lint/rules/eslint/no-dupe-args.md)

- Duplicate param `width`.
  at: function resize(width, height, width) {

## [no-dupe-class-members](../docs/lint/rules/eslint/no-dupe-class-members.md)

- Duplicate name `total`.
  at: total() {

## [no-dupe-else-if](../docs/lint/rules/eslint/no-dupe-else-if.md)

- This branch can never execute. Its condition is a duplicate or covered by previous conditions in the if-else-if chain.
  at: } else if (status === "active") {
- This branch can never execute. Its condition is a duplicate or covered by previous conditions in the if-else-if chain.
  at: } else if (user.isOwner && user.isVerified) {
- This branch can never execute. Its condition is a duplicate or covered by previous conditions in the if-else-if chain.
  at: } else if (user.isAdmin) {

## [no-dupe-keys](../docs/lint/rules/eslint/no-dupe-keys.md)

- Duplicate key `timeout`.
  at: timeout: 5000,
- Duplicate key `timeout`.
  at: "timeout": 5000,
- Duplicate key `1`.
  at: 0x1: "uno",

## [no-duplicate-case](../docs/lint/rules/eslint/no-duplicate-case.md)

- Duplicate case label.
  at: case "ArrowUp":
- Duplicate case label.
  at: case size > limit:

## [no-duplicate-imports](../docs/lint/rules/eslint/no-duplicate-imports.md)

- `node:fs/promises` import is duplicated.
  at: import { writeFile } from "node:fs/promises";
- `./parser.js` export is duplicated as import.
  at: export { tokenize } from "./parser.js";
- `./user` import is duplicated.
  at: import { loadUser } from "./user";

## [no-else-return](../docs/lint/rules/eslint/no-else-return.md)

- Unnecessary `else` after `return`.
  at: } else {
- Unnecessary `else` after `return`.
  at: } else if (user.guest) {

## [no-empty](../docs/lint/rules/eslint/no-empty.md)

- Empty block statement.
  at: } catch (error) {}
- Empty block statement.
  at: if (user.active) {
- Empty switch statement.
  at: switch (user.role) {
- Empty block statement.
  at: } finally {

## [no-empty-character-class](../docs/lint/rules/eslint/no-empty-character-class.md)

- Empty class.
  at: const isHexColor = /^#[]{6}$/.test(color);

## [no-empty-function](../docs/lint/rules/eslint/no-empty-function.md)

- Unexpected empty function `onClose`.
  at: function onClose() {}
- Unexpected empty method `onError`.
  at: onError: () => {},
- Unexpected empty function `noop`.
  at: function noop() {}

## [no-empty-pattern](../docs/lint/rules/eslint/no-empty-pattern.md)

- Unexpected empty object pattern.
  at: const { settings: {} } = user;
- Unexpected empty array pattern.
  at: const [] = items;
- Unexpected empty array pattern.
  at: function render([]) {
- Unexpected empty object pattern.
  at: function withServer({}, use) {
- Unexpected empty array pattern.
  at: function withServer([], use) {

## [no-empty-static-block](../docs/lint/rules/eslint/no-empty-static-block.md)

- Unexpected empty static block.
  at: static {}

## [no-eq-null](../docs/lint/rules/eslint/no-eq-null.md)

- Use `===` to compare with null.
  at: if (user == null) {
- Use `===` to compare with null.
  at: while (node != null) {

## [no-eval](../docs/lint/rules/eslint/no-eval.md)

- `eval` can be harmful.
  at: const settings = eval("(" + text + ")");
- `eval` can be harmful.
  at: const run = eval;
- `eval` can be harmful.
  at: globalThis.eval(code);
- `eval` can be harmful.
  at: (0, eval)(code);
- `eval` can be harmful.
  at: eval(code);

## [no-ex-assign](../docs/lint/rules/eslint/no-ex-assign.md)

- Do not assign to the exception parameter.
  at: error = new Error("Upload failed");
- Do not assign to the exception parameter.
  at: message = "Upload failed";

## [no-extend-native](../docs/lint/rules/eslint/no-extend-native.md)

- Array prototype is read only, properties should not be added.
  at: Array.prototype.last = function () {
- String prototype is read only, properties should not be added.
  at: Object.defineProperty(String.prototype, "shout", {
- String prototype is read only, properties should not be added.
  at: String.prototype.shout = function () {

## [no-extra-bind](../docs/lint/rules/eslint/no-extra-bind.md)

- The function binding is unnecessary.
  at: }.bind(user);
- The function binding is unnecessary.
  at: }).bind(user);
- The function binding is unnecessary.
  at: }.bind(form);

## [no-extra-boolean-cast](../docs/lint/rules/eslint/no-extra-boolean-cast.md)

- Redundant double negation.
  at: if (!!user) {
- Redundant Boolean call.
  at: const label = Boolean(count) ? "some" : "none";
- Redundant Boolean call.
  at: const isEmpty = !Boolean(items.length);
- Redundant double negation.
  at: if (!!user || guest) {
- Redundant double negation.
  at: if (loggedIn ? !!user : guest) {

## [no-extra-label](../docs/lint/rules/eslint/no-extra-label.md)

- This label `search` is unnecessary.
  at: break search;

## [no-fallthrough](../docs/lint/rules/eslint/no-fallthrough.md)

- Expected a `break` statement before `case`.
  at: case "published":
- Found a comment that would permit fallthrough, but case cannot fall through.
  at: // falls through

## [no-func-assign](../docs/lint/rules/eslint/no-func-assign.md)

- `format` is a function.
  at: format = value => value.toFixed(2);
- `retry` is a function.
  at: retry = null;

## [no-global-assign](../docs/lint/rules/eslint/no-global-assign.md)

- Read-only global `Promise` should not be modified.
  at: Promise = loadPromiseLibrary();
- Read-only global `window` should not be modified.
  at: window = createFakeWindow();
- Read-only global `status` should not be modified.
  at: status = "ready";
- Read-only global `analytics` should not be modified.
  at: analytics = createAnalytics();

## [no-implicit-coercion](../docs/lint/rules/eslint/no-implicit-coercion.md)

- Unexpected implicit coercion encountered. Use `Boolean(items.length)` instead.
  at: const hasItems = !!items.length;
- Unexpected implicit coercion encountered. Use `names.indexOf(user.name) !== -1` instead.
  at: const isMember = ~names.indexOf(user.name);
- Unexpected implicit coercion encountered. Use `Number(input.value)` instead.
  at: const quantity = +input.value;
- Unexpected implicit coercion encountered. Use `Number(row.price)` instead.
  at: const price = 1 * row.price;
- Unexpected implicit coercion encountered. Use `String(user.id)` instead.
  at: const id = "" + user.id;
- Unexpected implicit coercion encountered. Use `label = String(label)` instead.
  at: label += "";
- Unexpected implicit coercion encountered. Use `String(user.id)` instead.
  at: const id = `${user.id}`;

## [no-implicit-globals](../docs/lint/rules/eslint/no-implicit-globals.md)

- Unexpected `var` declaration in the global scope, wrap in an IIFE for a local variable, assign as global property for a global variable.
  at: var config = { debug: false };
- Unexpected function declaration in the global scope, wrap in an IIFE for a local variable, assign as global property for a global variable.
  at: function start() {
- Global variable leak, declare the variable if it is intended to be local.
  at: total = 0;
- Unexpected assignment to read-only global variable.
  at: Promise = Bluebird;
- Unexpected `const` declaration in the global scope, wrap in a block or in an IIFE.
  at: const config = { debug: false };
- Unexpected class declaration in the global scope, wrap in a block or in an IIFE.
  at: class Store {}

## [no-implied-eval](../docs/lint/rules/eslint/no-implied-eval.md)

- Implied eval. Consider passing a function instead of a string.
  at: setTimeout("refresh()", 1000);
- Implied eval. Consider passing a function instead of a string.
  at: setInterval("poll('" + url + "')", 5000);
- Implied eval. Consider passing a function instead of a string.
  at: window.setTimeout(`save(${id})`, 0);
- Implied eval. Consider passing a function instead of a string.
  at: setTimeout(code, 1000);

## [no-import-assign](../docs/lint/rules/eslint/no-import-assign.md)

- `config` is read-only.
  at: config = {};
- `retries` is read-only.
  at: retries += 1;
- The members of `settings` are read-only.
  at: settings.debug = true;
- The members of `settings` are read-only.
  at: delete settings.debug;
- The members of `settings` are read-only.
  at: Object.assign(settings, { debug: true });

## [no-inline-comments](../docs/lint/rules/eslint/no-inline-comments.md)

- Unexpected comment inline with code.
  at: const retries = 3; // the network is flaky
- Unexpected comment inline with code.
  at: const timeout = /* seconds */ 30;
- Unexpected comment inline with code.
  at: /* legacy */ connect(retries, timeout);
- Unexpected comment inline with code.
  at: <Article /> {/* The header comes from the layout. */}
- Unexpected comment inline with code.
  at: const locale = import(/* the default */ "./locale/en.js");

## [no-inner-declarations](../docs/lint/rules/eslint/no-inner-declarations.md)

- Move function declaration to program root.
  at: function log(message) {
- Move variable declaration to program root.
  at: var role = "admin";

## [no-invalid-regexp](../docs/lint/rules/eslint/no-invalid-regexp.md)

- Invalid regular expression: /[a-z/: Unterminated character class.
  at: const letters = new RegExp("[a-z");
- Invalid regular expression: /(\d+/: Unterminated group.
  at: const digits = RegExp("(\\d+");
- Duplicate flags (`g`) supplied to RegExp constructor.
  at: const twice = new RegExp("\\d+", "gg");
- Invalid flags supplied to RegExp constructor `x`.
  at: const unknown = new RegExp("\\d+", "x");
- Invalid flags supplied to RegExp constructor `X`.
  at: const digits = new RegExp("\\d+", "X");

## [no-invalid-this](../docs/lint/rules/eslint/no-invalid-this.md)

- Unexpected `this`.
  at: export const root = this;
- Unexpected `this`.
  at: return this.name;
- Unexpected `this`.
  at: this.total += item.price;
- Unexpected `this`.
  at: this.name = name;

## [no-irregular-whitespace](../docs/lint/rules/eslint/no-irregular-whitespace.md)

- Irregular whitespace not allowed.
  at: const total = price * quantity;
- Irregular whitespace not allowed.
  at: const weight = "10 kg";
- Irregular whitespace not allowed.
  at: // At most 10 kg.
- Irregular whitespace not allowed.
  at: const weight = `10 kg`;
- Irregular whitespace not allowed.
  at: const label = <span>10 kg</span>;
- Irregular whitespace not allowed.
  at: const pattern = /10 kg/;

## [no-iterator](../docs/lint/rules/eslint/no-iterator.md)

- Reserved name `__iterator__`.
  at: Playlist.prototype.__iterator__ = function () {
- Reserved name `__iterator__`.
  at: const iterate = playlist["__iterator__"];

## [no-label-var](../docs/lint/rules/eslint/no-label-var.md)

- Found identifier with same name as label.
  at: rows: for (const row of rows) {
- Found identifier with same name as label.
  at: top: for (const row of table.rows) {

## [no-labels](../docs/lint/rules/eslint/no-labels.md)

- Unexpected labeled statement.
  at: search: for (const row of rows) {
- Unexpected labeled statement.Unexpected label in break statement.
  at: break search;
- Unexpected labeled statement.
  at: setup: {
- Unexpected labeled statement.Unexpected label in break statement.
  at: if (!config) break setup;

## [no-lone-blocks](../docs/lint/rules/eslint/no-lone-blocks.md)

- Block is redundant.
  at: {
- Nested block is redundant.
  at: {

## [no-lonely-if](../docs/lint/rules/eslint/no-lonely-if.md)

- Unexpected if as the only statement in an else block.
  at: if (user.isMember) {

## [no-loop-func](../docs/lint/rules/eslint/no-loop-func.md)

- Function declared in a loop contains unsafe references to variable(s) `i`.
  at: buttons[i].onclick = function () {
- Function declared in a loop contains unsafe references to variable(s) `page`.
  at: tasks.push(() => download(pages[page]));

## [no-loss-of-precision](../docs/lint/rules/eslint/no-loss-of-precision.md)

- This number literal will lose precision at runtime.
  at: const orderId = 9007199254740993;
- This number literal will lose precision at runtime.
  at: const mask = 0x20000000000001;
- This number literal will lose precision at runtime.
  at: const huge = 1e400;
- This number literal will lose precision at runtime.
  at: const tiny = 1e-400;
- This number literal will lose precision at runtime.
  at: const pi = 3.14159265358979323846;

## [no-magic-numbers](../docs/lint/rules/eslint/no-magic-numbers.md)

- No magic number: 1.2.
  at: return price * 1.2;
- No magic number: 60000.
  at: setInterval(refresh, 60000);
- No magic number: 0.
  at: const first = items[0];
- No magic number: 3.
  at: function retry(times = 3) {}
- No magic number: 10.
  at: class Pool { size = 10; }
- Number constants declarations must use `const`.
  at: let timeout = 5000;
- No magic number: 8080.
  at: const server = { port: 8080 };
- No magic number: 5000.
  at: server.timeout = 5000;
- No magic number: 10.
  at: enum Level { Debug = 10 }
- No magic number: 1.
  at: type Dice = 1 | 2;
- No magic number: 2.
  at: type Dice = 1 | 2;
- No magic number: 10.
  at: class Pool { readonly size = 10; }
- No magic number: 0.
  at: type First = Row[0];

## [no-misleading-character-class](../docs/lint/rules/eslint/no-misleading-character-class.md)

- Unexpected surrogate pair in character class. Use `u` flag.
  at: const isThumbsUp = /^[👍]$/;
- Unexpected national flag in character class.
  at: const isFlag = /^[🇯🇵🇩🇪]$/u;
- Unexpected joined character sequence in character class.
  at: const isFamily = new RegExp("[👨‍👩‍👦]", "u");
- Unexpected combined character in character class.
  at: const accents = /[A\u0301]/;

## [no-mixed-requires](../docs/lint/rules/eslint/no-mixed-requires.md)

- Do not mix `require` and other declarations.
  at: const fs = require("fs"),
- Do not mix core, module, file and computed requires.
  at: const fs = require("fs"),
- Do not mix core, module, file and computed requires.
  at: const fs = require("node:fs"),
- Do not mix `require` and other declarations.
  at: const express = require("express"),

## [no-multi-assign](../docs/lint/rules/eslint/no-multi-assign.md)

- Unexpected chained assignment.
  at: const width = height = 100;
- Unexpected chained assignment.
  at: first = last = items[0];
- Unexpected chained assignment.
  at: width = this.height = 100;

## [no-multi-str](../docs/lint/rules/eslint/no-multi-str.md)

- Multiline support is limited to browsers supporting ES5 only.
  at: const help = "Usage: deploy <target> \

## [no-native-reassign](../docs/lint/rules/eslint/no-native-reassign.md)

- Read-only global `Promise` should not be modified.
  at: Promise = require("bluebird");
- Read-only global `Map` should not be modified.
  at: [Map, Set] = polyfills;
- Read-only global `Set` should not be modified.
  at: [Map, Set] = polyfills;

## [no-negated-condition](../docs/lint/rules/eslint/no-negated-condition.md)

- Unexpected negated condition.
  at: if (!user) {
- Unexpected negated condition.
  at: const label = count !== 1 ? "items" : "item";

## [no-negated-in-lhs](../docs/lint/rules/eslint/no-negated-in-lhs.md)

- The `in` expression's left operand is negated.
  at: if (!key in cache) {

## [no-nested-ternary](../docs/lint/rules/eslint/no-nested-ternary.md)

- Do not nest ternary expressions.
  at: const size = width > 1200 ? "large" : width > 600 ? "medium" : "small";
- Do not nest ternary expressions.
  at: const price = user ? (user.isMember ? 8 : 10) : 12;

## [no-new](../docs/lint/rules/eslint/no-new.md)

- Do not use `new` for side effects.
  at: new Router(routes);

## [no-new-func](../docs/lint/rules/eslint/no-new-func.md)

- The Function constructor is eval.
  at: const add = new Function("a", "b", "return a + b");
- The Function constructor is eval.
  at: const run = Function.apply(null, ["input", userCode]);

## [no-new-native-nonconstructor](../docs/lint/rules/eslint/no-new-native-nonconstructor.md)

- `Symbol` cannot be called as a constructor.
  at: const id = new Symbol("id");
- `BigInt` cannot be called as a constructor.
  at: const total = new BigInt(9007199254740991);

## [no-new-object](../docs/lint/rules/eslint/no-new-object.md)

- The object literal notation {} is preferable.
  at: const headers = new Object();

## [no-new-require](../docs/lint/rules/eslint/no-new-require.md)

- Unexpected use of new with require.
  at: const server = new require("./server");

## [no-new-symbol](../docs/lint/rules/eslint/no-new-symbol.md)

- `Symbol` cannot be called as a constructor.
  at: const id = new Symbol("id");

## [no-new-wrappers](../docs/lint/rules/eslint/no-new-wrappers.md)

- Do not use Boolean as a constructor.
  at: const enabled = new Boolean(false);
- Do not use String as a constructor.
  at: const name = new String("Ada");
- Do not use Number as a constructor.
  at: const port = new Number(input);

## [no-nonoctal-decimal-escape](../docs/lint/rules/eslint/no-nonoctal-decimal-escape.md)

- Don't use `\8` escape sequence.
  at: const version = "v\8.0";

## [no-obj-calls](../docs/lint/rules/eslint/no-obj-calls.md)

- `Math` is not a function.
  at: const random = Math();
- `JSON` is not a function.
  at: const parser = new JSON();
- `format` is reference to `Intl`, which is not a function.
  at: const text = format("en-US");
- `Reflect` is not a function.
  at: const now = globalThis.Reflect();

## [no-object-constructor](../docs/lint/rules/eslint/no-object-constructor.md)

- The object literal notation {} is preferable.
  at: const cache = new Object();
- The object literal notation {} is preferable.
  at: const totals = Object();

## [no-octal](../docs/lint/rules/eslint/no-octal.md)

- Octal literals should not be used.
  at: const mode = 0755;
- Octal literals should not be used.
  at: const month = 09;

## [no-octal-escape](../docs/lint/rules/eslint/no-octal-escape.md)

- Don't use octal: `\251`. Use `\u....` instead.
  at: const notice = "Copyright \251 2026";

## [no-param-reassign](../docs/lint/rules/eslint/no-param-reassign.md)

- Assignment to function parameter `price`.
  at: price = price * 1.2;
- Assignment to function parameter `count`.
  at: count++;
- Assignment to property of function parameter `user`.
  at: user.active = true;
- Assignment to property of function parameter `user`.
  at: delete user.pending;

## [no-path-concat](../docs/lint/rules/eslint/no-path-concat.md)

- Use path.join() or path.resolve() instead of + to create paths.
  at: const configPath = __dirname + "/config.json";

## [no-plusplus](../docs/lint/rules/eslint/no-plusplus.md)

- Unary operator `++` used.
  at: retries++;
- Unary operator `--` used.
  at: const next = queue[--position];
- Unary operator `++` used.
  at: i++;

## [no-process-env](../docs/lint/rules/eslint/no-process-env.md)

- Unexpected use of process.env.
  at: return open(process.env.DATABASE_URL);

## [no-process-exit](../docs/lint/rules/eslint/no-process-exit.md)

- Don't use process.exit(); throw an error instead.
  at: process.exit(1);

## [no-promise-executor-return](../docs/lint/rules/eslint/no-promise-executor-return.md)

- Return values from promise executor functions cannot be read.
  at: return cache.get(key);
- Return values from promise executor functions cannot be read.
  at: const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
- Return values from promise executor functions cannot be read.
  at: const wait = ms => new Promise(resolve => void setTimeout(resolve, ms));

## [no-proto](../docs/lint/rules/eslint/no-proto.md)

- The `__proto__` property is deprecated.
  at: const parent = user.__proto__;
- The `__proto__` property is deprecated.
  at: user["__proto__"] = admin;

## [no-prototype-builtins](../docs/lint/rules/eslint/no-prototype-builtins.md)

- Do not access Object.prototype method `hasOwnProperty` from target object.
  at: if (data.hasOwnProperty("id")) {
- Do not access Object.prototype method `isPrototypeOf` from target object.
  at: const isChild = base.isPrototypeOf(data);

## [no-redeclare](../docs/lint/rules/eslint/no-redeclare.md)

- `label` is already defined.
  at: var label = label || "items";
- `total` is already defined.
  at: var total = item.price;
- `log` is already defined.
  at: function log(message, level) {
- `process` is already defined as a built-in global variable.
  at: /* global process */

## [no-regex-spaces](../docs/lint/rules/eslint/no-regex-spaces.md)

- Spaces are hard to count. Use {3}.
  at: const line = /error   code/;
- Spaces are hard to count. Use {2}.
  at: const header = new RegExp("name  value");

## [no-restricted-exports](../docs/lint/rules/eslint/no-restricted-exports.md)

- `then` is restricted from being used as an exported name.
  at: export function then(callback) {
- `then` is restricted from being used as an exported name.
  at: export { whenReady as then };
- `_cache` is restricted from being used as an exported name.
  at: export const _cache = new Map();
- Exporting `default` is restricted.
  at: export default class User {}

## [no-restricted-globals](../docs/lint/rules/eslint/no-restricted-globals.md)

- Unexpected use of `fetch`. Use the client in api.js.
  at: fetch("/track?id=" + event.target.id);
- Unexpected use of `event`.
  at: fetch("/track?id=" + event.target.id);
- Unexpected use of `event`.
  at: console.log(window.event);
- Unexpected use of `fetch`.
  at: global.fetch("/status");

## [no-restricted-imports](../docs/lint/rules/eslint/no-restricted-imports.md)

- `moment` import is restricted from being used.
  at: import moment from "moment";
- `lodash` import is restricted from being used. Use lodash-es.
  at: export { merge } from "lodash";
- `useLayoutEffect` import from `react` is restricted.
  at: import { useLayoutEffect, useState } from "react";
- import is invalid because `useLayoutEffect` from `react` is restricted.
  at: import * as React from "react";
- `@acme/billing/internal` import is restricted from being used by a pattern.
  at: import { ledger } from "@acme/billing/internal";
- `../../shared/parse.js` import is restricted from being used by a pattern. Import from the package root.
  at: import { parse } from "../../shared/parse.js";
- `LegacyArrow` import from `./icons/arrows.js` is restricted from being used by a pattern.
  at: import { LegacyArrow, Arrow } from "./icons/arrows.js";

## [no-restricted-modules](../docs/lint/rules/eslint/no-restricted-modules.md)

- `fs` module is restricted from being used.
  at: const fs = require("fs");
- `request` module is restricted from being used. Use fetch().
  at: const request = require("request");
- `request` module is restricted from being used.
  at: const request = require("request");
- `lodash/merge` module is restricted from being used by a pattern.
  at: const merge = require("lodash/merge");

## [no-restricted-properties](../docs/lint/rules/eslint/no-restricted-properties.md)

- `Math.pow` is restricted from being used. Use the ** operator.
  at: const area = Math.pow(side, 2);
- `Math.pow` is restricted from being used. Use the ** operator.
  at: const volume = Math["pow"](side, 3);
- `Math.pow` is restricted from being used. Use the ** operator.
  at: const { pow } = Math;
- `__proto__` is restricted from being used. Use Object.getPrototypeOf().
  at: const parent = user.__proto__;
- `process.exit` is restricted from being used. Only these properties are allowed: env.
  at: process.exit(1);
- `push` is restricted from being used. Property `push` is only allowed on these objects: router.
  at: items.push(item);

## [no-restricted-syntax](../docs/lint/rules/eslint/no-restricted-syntax.md)

- Using `ForInStatement` is not allowed.
  at: for (const key in settings) {
- Pass a function to setTimeout.
  at: setTimeout("refresh()", 1000);
- Use a union of strings.
  at: enum Color {

## [no-return-assign](../docs/lint/rules/eslint/no-return-assign.md)

- Return statement should not contain assignment.
  at: return user.name = name;
- Arrow function should not return assignment.
  at: const select = (item) => selected = item;
- Return statement should not contain assignment.
  at: return (current = current.next);

## [no-return-await](../docs/lint/rules/eslint/no-return-await.md)

- Redundant use of `await` on a return value.
  at: return await db.find(id);
- Redundant use of `await` on a return value.
  at: const getItems = async () => await db.all();

## [no-script-url](../docs/lint/rules/eslint/no-script-url.md)

- Script URL is a form of eval.
  at: link.href = "javascript:void(0)";
- Script URL is a form of eval.
  at: location.href = `JavaScript:save()`;

## [no-self-assign](../docs/lint/rules/eslint/no-self-assign.md)

- `name` is assigned to itself.
  at: name = name;
- `user.name` is assigned to itself.
  at: user.name = user.name;
- `user` is assigned to itself.
  at: [user, name] = [user, "guest"];

## [no-self-compare](../docs/lint/rules/eslint/no-self-compare.md)

- Comparing to itself is potentially pointless.
  at: return user.id === user.id;
- Comparing to itself is potentially pointless.
  at: if (price !== price) {

## [no-sequences](../docs/lint/rules/eslint/no-sequences.md)

- Unexpected use of comma operator.
  at: count++, save();
- Unexpected use of comma operator.
  at: while (item = queue.shift(), item) {
- Unexpected use of comma operator.
  at: const log = (value) => (console.log(value), value);
- Unexpected use of comma operator.
  at: const last = (step(), result());

## [no-setter-return](../docs/lint/rules/eslint/no-setter-return.md)

- Setter cannot return a value.
  at: return this;
- Setter cannot return a value.
  at: return Number(value);

## [no-shadow](../docs/lint/rules/eslint/no-shadow.md)

- `user` is already declared in the upper scope on line 1 column 7.
  at: function greet(user) {
- `Map` is already a global variable.
  at: const Map = createIndex(entries);
- `title` is already declared in the upper scope on line 6 column 7.
  at: const title = "Draft";
- `Config` is already declared in the upper scope on line 1 column 6.
  at: const Config = read("config.json");
- `value` is already declared in the upper scope on line 1 column 7.
  at: type Handler = (value: string) => void;

## [no-shadow-restricted-names](../docs/lint/rules/eslint/no-shadow-restricted-names.md)

- Shadowing of global property `undefined`.
  at: const undefined = "none";
- Shadowing of global property `NaN`.
  at: function toNumber(text, NaN) {
- Shadowing of global property `globalThis`.
  at: const globalThis = window;

## [no-sparse-arrays](../docs/lint/rules/eslint/no-sparse-arrays.md)

- Unexpected comma in middle of array.
  at: const colors = ["red",, "blue"];

## [no-sync](../docs/lint/rules/eslint/no-sync.md)

- Unexpected sync method: `readFileSync`.
  at: const page = fs.readFileSync("index.html", "utf8");
- Unexpected sync method: `readFileSync`.
  at: return JSON.parse(fs.readFileSync("config.json", "utf8"));

## [no-template-curly-in-string](../docs/lint/rules/eslint/no-template-curly-in-string.md)

- Unexpected template string expression.
  at: const greeting = "Hello, ${user.name}!";

## [no-ternary](../docs/lint/rules/eslint/no-ternary.md)

- Ternary operator used.
  at: const label = count === 1 ? "item" : "items";

## [no-this-before-super](../docs/lint/rules/eslint/no-this-before-super.md)

- `this` is not allowed before `super()`.
  at: this.role = "admin";
- `super` is not allowed before `super()`.
  at: super.validate(name);

## [no-throw-literal](../docs/lint/rules/eslint/no-throw-literal.md)

- Expected an error object to be thrown.
  at: if (!id) throw "id is required";
- Expected an error object to be thrown.
  at: if (id < 0) throw { code: 400 };
- Expected an error object to be thrown.
  at: if (id > max) throw "no such id: " + id;
- Do not throw undefined.
  at: throw undefined;

## [no-unassigned-vars](../docs/lint/rules/eslint/no-unassigned-vars.md)

- `status` is always `undefined` because it's never assigned.
  at: let status;

## [no-undef](../docs/lint/rules/eslint/no-undef.md)

- `taxRate` is not defined.
  at: return items.reduce((sum, item) => sum + item.price, 0) * taxRate;
- `analytics` is not defined.
  at: if (typeof analytics !== "undefined") {

## [no-undef-init](../docs/lint/rules/eslint/no-undef-init.md)

- It's not necessary to initialize `selected` to undefined.
  at: let selected = undefined;

## [no-undefined](../docs/lint/rules/eslint/no-undefined.md)

- Unexpected use of undefined.
  at: let selected = undefined;
- Unexpected use of undefined.
  at: if (selected === undefined) {
- Unexpected use of undefined.
  at: function render(options, undefined) {

## [no-underscore-dangle](../docs/lint/rules/eslint/no-underscore-dangle.md)

- Unexpected dangling `_` in `_cache`.
  at: const _cache = new Map();
- Unexpected dangling `_` in `load_`.
  at: function load_(id) {
- Unexpected dangling `_` in `load_`.Unexpected dangling `_` in `_id`.
  at: return user._id === id;
- Unexpected dangling `_` in `_items`.
  at: _items = new Map();
- Unexpected dangling `_` in `#_count`.
  at: #_count = 0;
- Unexpected dangling `_` in `_reset`.
  at: _reset() {}
- Unexpected dangling `_` in `_event`.
  at: function onClick(_event) {

## [no-unexpected-multiline](../docs/lint/rules/eslint/no-unexpected-multiline.md)

- Unexpected newline between object and [ of property access.
  at: [first, last].forEach(print)
- Unexpected newline between function and ( of function call.
  at: (async () => {
- Unexpected newline between template tag and template literal.
  at: `item-${id}`.trim()
- Unexpected newline between numerator and division operator.
  at: /id/g.test(text)

## [no-unmodified-loop-condition](../docs/lint/rules/eslint/no-unmodified-loop-condition.md)

- `node` is not modified in this loop.
  at: while (node) {
- `high` is not modified in this loop.
  at: while (urgent ? high : low) {
- `low` is not modified in this loop.
  at: while (urgent ? high : low) {

## [no-unneeded-ternary](../docs/lint/rules/eslint/no-unneeded-ternary.md)

- Unnecessary use of boolean literals in conditional expression.
  at: const isAdult = age >= 18 ? true : false;
- Unnecessary use of boolean literals in conditional expression.
  at: const isGuest = user ? false : true;
- Unnecessary use of conditional expression for default assignment.
  at: const title = name ? name : "Untitled";

## [no-unreachable](../docs/lint/rules/eslint/no-unreachable.md)

- Unreachable code.
  at: console.log("computed", item.id);
- Unreachable code.
  at: cleanUp();
- Unreachable code.
  at: role = "admin";

## [no-unreachable-loop](../docs/lint/rules/eslint/no-unreachable-loop.md)

- Invalid loop. Its body allows only one iteration.
  at: for (const result of results) {
- Invalid loop. Its body allows only one iteration.
  at: for (const item of items) {

## [no-unsafe-finally](../docs/lint/rules/eslint/no-unsafe-finally.md)

- Unsafe usage of ReturnStatement.
  at: return {};

## [no-unsafe-negation](../docs/lint/rules/eslint/no-unsafe-negation.md)

- Unexpected negating the left operand of `in` operator.
  at: if (!key in cache) {
- Unexpected negating the left operand of `instanceof` operator.
  at: if (!error instanceof TypeError) {
- Unexpected negating the left operand of `<` operator.
  at: if (!count < limit) {

## [no-unsafe-optional-chaining](../docs/lint/rules/eslint/no-unsafe-optional-chaining.md)

- Unsafe usage of optional chaining. If it short-circuits with `undefined` the evaluation will throw TypeError.
  at: const { name } = user?.profile;
- Unsafe usage of optional chaining. If it short-circuits with `undefined` the evaluation will throw TypeError.
  at: for (const item of order?.items) {
- Unsafe usage of optional chaining. If it short-circuits with `undefined` the evaluation will throw TypeError.
  at: const all = [...order?.items];
- Unsafe usage of optional chaining. If it short-circuits with `undefined` the evaluation will throw TypeError.
  at: const data = (await response?.json()).data;
- Unsafe usage of optional chaining. If it short-circuits with `undefined` the evaluation will throw TypeError.
  at: const city = (user?.address).city;
- Unsafe arithmetic operation on optional chaining. It can result in NaN.
  at: const total = cart?.subtotal + shipping;

## [no-unused-expressions](../docs/lint/rules/eslint/no-unused-expressions.md)

- Expected an assignment or function call and instead saw an expression.
  at: server.close;
- Expected an assignment or function call and instead saw an expression.
  at: count === 0;
- Expected an assignment or function call and instead saw an expression.
  at: `Hello, ${name}`;
- Expected an assignment or function call and instead saw an expression.
  at: isReady && start;
- Expected an assignment or function call and instead saw an expression.
  at: isReady ? start : wait;
- Expected an assignment or function call and instead saw an expression.
  at: isReady && start();
- Expected an assignment or function call and instead saw an expression.
  at: isReady ? start() : wait();
- Expected an assignment or function call and instead saw an expression.
  at: <Spinner />;

## [no-unused-labels](../docs/lint/rules/eslint/no-unused-labels.md)

- `rows:` is defined but never used.
  at: rows: for (const row of table) {
- `id:` is defined but never used.
  at: const ids = items.map(item => { id: item.id });

## [no-unused-private-class-members](../docs/lint/rules/eslint/no-unused-private-class-members.md)

- `#count` is defined but never used.
  at: #count = 0;
- `#step` is defined but never used.
  at: #step = 1;
- `#log` is defined but never used.
  at: #log() {
- Private class member `count` is defined but never used.
  at: private count = 0;

## [no-unused-vars](../docs/lint/rules/eslint/no-unused-vars.md)

- `readFile` is defined but never used.
  at: import { readFile, writeFile } from "node:fs/promises";
- `saved` is assigned a value but never used.
  at: let saved = 0;
- `save` is defined but never used.
  at: async function save(path, data, options) {
- `options` is defined but never used.
  at: async function save(path, data, options) {
- `item` is defined but never used.
  at: export const doubled = items.map((item, index) => index * 2);
- `password` is assigned a value but never used.
  at: const { password, ...publicUser } = user;
- `_timeout` is marked as ignored but is used. Used vars must not match /^_/u.
  at: const _timeout = 500;
- `analytics` is defined but never used.
  at: /* global analytics */

## [no-use-before-define](../docs/lint/rules/eslint/no-use-before-define.md)

- `limit` was used before it was defined.
  at: console.log(limit);
- `start` was used before it was defined.
  at: start();
- `total` was used before it was defined.
  at: const total = total + 1;
- `limit` was used before it was defined.
  at: return limit;
- `User` was used before it was defined.
  at: let current: User;

## [no-useless-assignment](../docs/lint/rules/eslint/no-useless-assignment.md)

- The value assigned to `name` is not used in subsequent statements.
  at: let name = "guest";
- The value assigned to `status` is not used in subsequent statements.
  at: status = "done";

## [no-useless-backreference](../docs/lint/rules/eslint/no-useless-backreference.md)

- Backreference `\1` will be ignored. It references group `(["`])' which appears later in the pattern.
  at: const quoted = /\1.*?(["'])/;
- Backreference `\1` will be ignored. It references group `(a)` which is in another alternative.
  at: const either = /(a)|\1b/;
- Backreference `\1` will be ignored. It references group `(\w\1)` from within that group.
  at: const doubled = new RegExp("(\\w\\1)");
- Backreference `\1` will be ignored. It references group `(["`])' which is in a negative lookaround.
  at: const notQuoted = /(?!(["']))\w+\1/;

## [no-useless-call](../docs/lint/rules/eslint/no-useless-call.md)

- Unnecessary `.call()`.
  at: format.call(undefined, value, locale);
- Unnecessary `.apply()`.
  at: format.apply(null, [value, locale]);
- Unnecessary `.call()`.
  at: logger.write.call(logger, message);

## [no-useless-catch](../docs/lint/rules/eslint/no-useless-catch.md)

- Unnecessary try/catch wrapper.
  at: try {
- Unnecessary catch clause.
  at: } catch (error) {

## [no-useless-computed-key](../docs/lint/rules/eslint/no-useless-computed-key.md)

- Unnecessarily computed property [`content-type`] found.
  at: const headers = { ["content-type"]: "text/plain", [0]: "first" };
- Unnecessarily computed property [0] found.
  at: const headers = { ["content-type"]: "text/plain", [0]: "first" };
- Unnecessarily computed property [`content-type`] found.
  at: const { ["content-type"]: type } = headers;
- Unnecessarily computed property [`clear`] found.
  at: ["clear"]() {}

## [no-useless-concat](../docs/lint/rules/eslint/no-useless-concat.md)

- Unexpected string concatenation of literals.
  at: const greeting = "Hello, " + "world";
- Unexpected string concatenation of literals.
  at: const path = base + "/api" + `/users`;

## [no-useless-constructor](../docs/lint/rules/eslint/no-useless-constructor.md)

- Useless constructor.
  at: constructor() {}
- Useless constructor.
  at: constructor(name, options) {

## [no-useless-escape](../docs/lint/rules/eslint/no-useless-escape.md)

- Unnecessary escape character: \'.
  at: const quote = "It\'s here";
- Unnecessary escape character: \d.
  at: const digits = new RegExp("\d+");
- Unnecessary escape character: \#.
  at: const price = `\#${amount}`;
- Unnecessary escape character: \..
  at: const email = /[\w\.]+\@example\.com/;
- Unnecessary escape character: \@.
  at: const email = /[\w\.]+\@example\.com/;

## [no-useless-rename](../docs/lint/rules/eslint/no-useless-rename.md)

- Import load unnecessarily renamed.
  at: import { load as load } from "./store.js";
- Destructuring assignment id unnecessarily renamed.
  at: const { id: id } = load();
- Export id unnecessarily renamed.
  at: export { id as id };

## [no-useless-return](../docs/lint/rules/eslint/no-useless-return.md)

- Unnecessary return statement.
  at: return;

## [no-var](../docs/lint/rules/eslint/no-var.md)

- Unexpected var, use let or const instead.
  at: for (var i = 0; i < 3; i++) {
- Unexpected var, use let or const instead.
  at: declare var BUILD_ID: string;

## [no-void](../docs/lint/rules/eslint/no-void.md)

- Expected `undefined` and instead saw `void`.
  at: let selected = void 0;
- Expected `undefined` and instead saw `void`.
  at: button.onclick = () => void save();
- Expected `undefined` and instead saw `void`.
  at: const result = void save();

## [no-warning-comments](../docs/lint/rules/eslint/no-warning-comments.md)

- Unexpected `todo` comment: `TODO: handle an empty list`.
  at: // TODO: handle an empty list
- Unexpected `fixme` comment: `fixme: rounding`.
  at: /* fixme: rounding */
- Unexpected `hack` comment: `HACK: the server sends the date as a...`.
  at: // HACK: the server sends the date as a string
- Unexpected `todo` comment: `This is slow, todo: cache the result`.
  at: // This is slow, todo: cache the result
- Unexpected `todo` comment: `* * TODO: document the arguments`.
  at: /**

## [no-with](../docs/lint/rules/eslint/no-with.md)

- Unexpected use of `with` statement.
  at: with (point) {

## [object-shorthand](../docs/lint/rules/eslint/object-shorthand.md)

- Expected property shorthand.
  at: name: name,
- Expected method shorthand.
  at: save: function () {
- Expected longform property syntax.
  at: const user = { name, save() {} };
- Expected longform method syntax.
  at: const user = { name, save() {} };
- Unexpected mix of shorthand and non-shorthand properties.
  at: const user = { name, email: address };
- Expected shorthand for all properties.
  at: const user = { name: name, email: email };
- Expected longform method syntax for string literal keys.
  at: const handlers = { "user-created"() {} };
- Expected method shorthand.
  at: save: () => {

## [one-var](../docs/lint/rules/eslint/one-var.md)

- Combine this with the previous `const` statement.
  at: const height = shape.height;
- Split `let` declarations into multiple statements.
  at: let first = 1, second = 2;
- Combine this with the previous `let` statement.
  at: let second = 2;
- Split requires to be separated into a single block.
  at: var fs = require("fs"), limit = 10;

## [operator-assignment](../docs/lint/rules/eslint/operator-assignment.md)

- Assignment (=) can be replaced with operator assignment (+=).
  at: total = total + price;
- Assignment (=) can be replaced with operator assignment (+=).
  at: user.visits = user.visits + 1;
- Assignment (=) can be replaced with operator assignment (*=).
  at: area = width * area;
- Unexpected operator assignment (+=) shorthand.
  at: total += price;

## [prefer-arrow-callback](../docs/lint/rules/eslint/prefer-arrow-callback.md)

- Unexpected function expression.
  at: const prices = items.map(function (item) {
- Unexpected function expression.
  at: button.addEventListener("click", function () {

## [prefer-const](../docs/lint/rules/eslint/prefer-const.md)

- `total` is never reassigned. Use `const` instead.
  at: let total = items.length;
- `item` is never reassigned. Use `const` instead.
  at: for (let item of items) {
- `label` is never reassigned. Use `const` instead.
  at: label = "Total";
- `id` is never reassigned. Use `const` instead.
  at: let { id, name } = user;
- `timer` is never reassigned. Use `const` instead.
  at: let timer;

## [prefer-destructuring](../docs/lint/rules/eslint/prefer-destructuring.md)

- Use object destructuring.
  at: const name = user.name;
- Use array destructuring.
  at: const first = items[0];
- Use object destructuring.
  at: email = user.email;
- Use object destructuring.
  at: const label = user.name;
- Use object destructuring.
  at: const value = settings[key];
- Use object destructuring.
  at: const email = user.email;

## [prefer-exponentiation-operator](../docs/lint/rules/eslint/prefer-exponentiation-operator.md)

- Use the `**` operator instead of `Math.pow`.
  at: const area = Math.PI * Math.pow(radius, 2);
- Use the `**` operator instead of `Math.pow`.
  at: const distance = Math.sqrt(Math.pow(dx, 2) + Math.pow(dy, 2));

## [prefer-named-capture-group](../docs/lint/rules/eslint/prefer-named-capture-group.md)

- Capture group `(\d{4})` should be converted to a named or non-capturing group.Capture group `(\d{2})` should be converted to a named or non-capturing group.
  at: const date = /(\d{4})-(\d{2})/.exec(input);
- Capture group `([0-9]+)` should be converted to a named or non-capturing group.
  at: const version = new RegExp("v([0-9]+)");

## [prefer-numeric-literals](../docs/lint/rules/eslint/prefer-numeric-literals.md)

- Use binary literals instead of parseInt().
  at: const mask = parseInt("1010", 2);
- Use octal literals instead of Number.parseInt().
  at: const mode = Number.parseInt("644", 8);
- Use hexadecimal literals instead of parseInt().
  at: const color = parseInt("ff8800", 16);

## [prefer-object-has-own](../docs/lint/rules/eslint/prefer-object-has-own.md)

- Use `Object.hasOwn()` instead of `Object.prototype.hasOwnProperty.call()`.
  at: if (Object.prototype.hasOwnProperty.call(user, "email")) {
- Use `Object.hasOwn()` instead of `Object.prototype.hasOwnProperty.call()`.
  at: const isSet = {}.hasOwnProperty.call(settings, key);
- Use `Object.hasOwn()` instead of `Object.prototype.hasOwnProperty.call()`.
  at: const isCached = Object.hasOwnProperty.call(cache, id);

## [prefer-object-spread](../docs/lint/rules/eslint/prefer-object-spread.md)

- Use an object spread instead of `Object.assign` eg: `{ ...foo }`.
  at: const settings = Object.assign({}, defaults, options);
- Use an object spread instead of `Object.assign` eg: `{ ...foo }`.
  at: const admin = Object.assign({ role: "admin" }, user);
- Use an object literal instead of `Object.assign`. eg: `{ foo: bar }`.
  at: const point = Object.assign({ x: 0, y: 0 });

## [prefer-promise-reject-errors](../docs/lint/rules/eslint/prefer-promise-reject-errors.md)

- Expected the Promise rejection reason to be an Error.
  at: Promise.reject("User not found");
- Expected the Promise rejection reason to be an Error.
  at: reject({ code: 404 });
- Expected the Promise rejection reason to be an Error.
  at: Promise.reject(undefined);

## [prefer-reflect](../docs/lint/rules/eslint/prefer-reflect.md)

- Avoid using Function.prototype.apply, instead use Reflect.apply.
  at: save.apply(user, args);
- Avoid using Function.prototype.call, instead use Reflect.apply.
  at: save.call(user, "draft");
- Avoid using Object.defineProperty, instead use Reflect.defineProperty.
  at: Object.defineProperty(user, "id", { value: 1 });
- Avoid using the delete keyword, instead use Reflect.deleteProperty.
  at: delete user.email;

## [prefer-regex-literals](../docs/lint/rules/eslint/prefer-regex-literals.md)

- Use a regular expression literal instead of the `RegExp` constructor.
  at: const digits = new RegExp("\\d+");
- Use a regular expression literal instead of the `RegExp` constructor.
  at: const word = RegExp("hello", "gi");
- Use a regular expression literal instead of the `RegExp` constructor.
  at: const path = new RegExp(String.raw`\.tsx?$`);
- Regular expression literal is unnecessarily wrapped within a `RegExp` constructor.
  at: const digits = new RegExp(/\d+/);
- Use regular expression literal with flags instead of the `RegExp` constructor.
  at: const word = new RegExp(/hello/, "gi");

## [prefer-rest-params](../docs/lint/rules/eslint/prefer-rest-params.md)

- Use the rest parameters instead of `arguments`.
  at: const parts = Array.prototype.slice.call(arguments, 1);

## [prefer-spread](../docs/lint/rules/eslint/prefer-spread.md)

- Use the spread operator instead of `.apply()`.
  at: const highest = Math.max.apply(Math, values);
- Use the spread operator instead of `.apply()`.
  at: notify.apply(null, listeners);
- Use the spread operator instead of `.apply()`.
  at: logger.info.apply(logger, parts);

## [prefer-template](../docs/lint/rules/eslint/prefer-template.md)

- Unexpected string concatenation.
  at: const greeting = "Hello, " + user.name + "!";
- Unexpected string concatenation.
  at: const url = base + "/users/" + id;

## [preserve-caught-error](../docs/lint/rules/eslint/preserve-caught-error.md)

- There is no `cause` attached to the symptom error being thrown.
  at: throw new Error("Could not load the config");
- The symptom error is being thrown with an incorrect `cause`.
  at: throw new Error("Could not load the config", { cause: error.message });
- Re-throws cannot preserve the caught error as a part of it is being lost due to destructuring.
  at: } catch ({ message }) {
- The caught error is not accessible because the catch clause lacks the error parameter. Start referencing the caught error using the catch parameter.
  at: throw new Error("Could not load the config");
- There is no `cause` attached to the symptom error being thrown.
  at: throw new ConfigError("Could not load the config");
- There is no `cause` attached to the symptom error being thrown.
  at: throw new HttpError(502, "Could not fetch the user");

## [radix](../docs/lint/rules/eslint/radix.md)

- Missing radix parameter.
  at: const page = parseInt(query.page);
- Missing radix parameter.
  at: const size = Number.parseInt(query.size);
- Invalid radix parameter, must be an integer between 2 and 36.
  at: const level = parseInt(input, 1);
- Invalid radix parameter, must be an integer between 2 and 36.
  at: const depth = parseInt(input, "10");

## [require-atomic-updates](../docs/lint/rules/eslint/require-atomic-updates.md)

- Possible race condition: `total` might be reassigned based on an outdated value of `total`.
  at: total += await fetchPrice(id);
- Possible race condition: `session.user` might be assigned based on an outdated state of `session`.
  at: session.user = await fetchUser(session.id);

## [require-await](../docs/lint/rules/eslint/require-await.md)

- Async function `getUser` has no `await` expression.
  at: async function getUser(id) {
- Async function `saveAll` has no `await` expression.
  at: async function saveAll(items) {

## [require-unicode-regexp](../docs/lint/rules/eslint/require-unicode-regexp.md)

- Use the `u` flag.
  at: const oneCharacter = /^.$/;
- Use the `u` flag.
  at: const word = new RegExp("\\w+", "g");
- Use the `v` flag.
  at: const oneCharacter = /^.$/u;

## [require-yield](../docs/lint/rules/eslint/require-yield.md)

- This generator function does not have `yield`.
  at: function* ids() {

## [sort-imports](../docs/lint/rules/eslint/sort-imports.md)

- Member `readFile` of the import declaration should be sorted alphabetically.
  at: import { writeFile, readFile } from "node:fs/promises";
- Imports should be sorted alphabetically.
  at: import fs from "node:fs";
- Expected `multiple` syntax before `single` syntax.
  at: import { readFile, writeFile } from "node:fs/promises";

## [sort-keys](../docs/lint/rules/eslint/sort-keys.md)

- Expected object keys to be in ascending order. `email` should be before `name`.
  at: email: "ada@example.com",
- Expected object keys to be in ascending order. `item10` should be before `item2`.
  at: const prices = { item2: 5, item10: 9 };

## [sort-vars](../docs/lint/rules/eslint/sort-vars.md)

- Variables within the same declaration block should be sorted alphabetically.
  at: let width, height, depth;
- Variables within the same declaration block should be sorted alphabetically.
  at: let app, Button, config;

## [strict](../docs/lint/rules/eslint/strict.md)

- 'use strict' is unnecessary inside of modules.
  at: "use strict";
- Use the global form of 'use strict'.
  at: const { save } = require("./store.cjs");
- Use the function form of 'use strict'.
  at: "use strict";
- Use the function form of 'use strict'.
  at: function setup() {

## [symbol-description](../docs/lint/rules/eslint/symbol-description.md)

- Expected Symbol to have a description.
  at: const userId = Symbol();

## [unicode-bom](../docs/lint/rules/eslint/unicode-bom.md)

- Expected Unicode BOM (Byte Order Mark).
  at: const port = 3000;

## [use-isnan](../docs/lint/rules/eslint/use-isnan.md)

- Use the isNaN function to compare with NaN.
  at: if (price === NaN) {
- 'case NaN' can never match. Use Number.isNaN before the switch.
  at: case NaN:
- Array prototype method `indexOf` cannot find NaN.
  at: const hasBadPrice = prices.indexOf(NaN) !== -1;

## [valid-typeof](../docs/lint/rules/eslint/valid-typeof.md)

- Invalid typeof comparison value.
  at: if (typeof name === "strnig") {
- Invalid typeof comparison value.
  at: if (typeof callback === undefined) {
- Invalid typeof comparison value.
  at: if (typeof user === null) {
- Typeof comparisons should be to string literals.
  at: if (typeof value === expectedType) {

## [vars-on-top](../docs/lint/rules/eslint/vars-on-top.md)

- All `var` declarations must be at the top of the function scope.
  at: for (var i = 0; i < items.length; i++) {
- All `var` declarations must be at the top of the function scope.
  at: var price = items[i].price;

## [yoda](../docs/lint/rules/eslint/yoda.md)

- Expected literal to be on the right side of ===.
  at: if ("red" === color) {
- Expected literal to be on the right side of <.
  at: if (0 < count) {
- Expected literal to be on the right side of <=.
  at: const isPercent = 0 <= value && value <= 100;
