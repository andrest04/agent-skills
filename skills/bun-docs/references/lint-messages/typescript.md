# Lint messages: typescript

Messages that bun lint reports for the examples on each rule page, with the line they point to.

## [@typescript-eslint/adjacent-overload-signatures](../docs/lint/rules/typescript/adjacent-overload-signatures.md)

- All get signatures should be adjacent.
  at: get(key: string, fallback: string): string;
- All parse signatures should be adjacent.
  at: declare function parse(input: Uint8Array): number;

## [@typescript-eslint/array-type](../docs/lint/rules/typescript/array-type.md)

- Array type using `Array<string>` is forbidden. Use `string[]` instead.
  at: const names: Array<string> = [];
- Array type using `ReadonlyArray<number>` is forbidden. Use `readonly number[]` instead.
  at: const ids: ReadonlyArray<number> = [1, 2];
- Array type using `string[]` is forbidden. Use `Array<string>` instead.
  at: const names: string[] = [];
- Array type using `Array<string>` is forbidden for simple types. Use `string[]` instead.
  at: const names: Array<string> = [];
- Array type using `T[]` is forbidden for non-simple types. Use `Array<T>` instead.
  at: const values: (string | number)[] = [];

## [@typescript-eslint/await-thenable](../docs/lint/rules/typescript/await-thenable.md)

- Unexpected `await` of a non-Promise (non-"Thenable") value.
  at: const config = await readConfig();
- Unexpected `for await...of` of a value that is not async iterable.
  at: for await (const port of ports) {
- Unexpected iterable of non-Promise (non-"Thenable") values passed to promise aggregator.
  at: await Promise.all([load(1), 2]);

## [@typescript-eslint/ban-ts-comment](../docs/lint/rules/typescript/ban-ts-comment.md)

- Use `@ts-expect-error` instead of `@ts-ignore`, as `@ts-ignore` will do nothing if the following line is error-free.
  at: // @ts-ignore
- Include a description after the `@ts-expect-error` directive to explain why the @ts-expect-error is necessary. The description must be 3 characters or longer.
  at: // @ts-expect-error
- Do not use `@ts-nocheck` because it alters compilation errors.
  at: // @ts-nocheck
- Include a description after the `@ts-expect-error` directive to explain why the @ts-expect-error is necessary. The description must be 10 characters or longer.
  at: // @ts-expect-error: todo
- The description for the `@ts-expect-error` directive must match the ^: TS\d+ because .+$ format.
  at: // @ts-expect-error: PORT is always set

## [@typescript-eslint/ban-tslint-comment](../docs/lint/rules/typescript/ban-tslint-comment.md)

- tslint comment detected: `/* tslint:disable */`
  at: /* tslint:disable */
- tslint comment detected: `// tslint:disable-line:no-console`
  at: console.log(port); // tslint:disable-line:no-console

## [@typescript-eslint/ban-types](../docs/lint/rules/typescript/ban-types.md)

- Do not use `String` as a type. Use `string` instead
  at: function greet(name: String, onDone: Function) {
- Don't use `Function` as a type
  at: function greet(name: String, onDone: Function) {
- Prefer explicitly define the object shape
  at: let settings: {} = 0;
- 'The `Object` type actually means `any non-nullish value`
  at: let extra: Object = "";

## [@typescript-eslint/class-literal-property-style](../docs/lint/rules/typescript/class-literal-property-style.md)

- Literals should be exposed using readonly fields.
  at: get host() {
- Literals should be exposed using getters.
  at: readonly host = "localhost";

## [@typescript-eslint/class-methods-use-this](../docs/lint/rules/typescript/class-methods-use-this.md)

- Expected `this` to be used by class method `format`.
  at: format(amount: number) {
- Expected `this` to be used by class method `round`.
  at: round = (amount: number) => Math.round(amount);
- Expected `this` to be used by class method `frame`.
  at: private frame() {

## [@typescript-eslint/consistent-generic-constructors](../docs/lint/rules/typescript/consistent-generic-constructors.md)

- The generic type arguments should be specified as part of the constructor type arguments.
  at: const scores: Map<string, number> = new Map();
- The generic type arguments should be specified as part of the constructor type arguments.
  at: players: Set<string> = new Set();
- The generic type arguments should be specified as part of the constructor type arguments.
  at: function start(seen: Set<string> = new Set()) {}
- The generic type arguments should be specified as part of the type annotation.
  at: const scores = new Map<string, number>();

## [@typescript-eslint/consistent-indexed-object-style](../docs/lint/rules/typescript/consistent-indexed-object-style.md)

- A record is preferred over an index signature.
  at: type Scores = { [player: string]: number };
- A record is preferred over an index signature.
  at: interface Prices {
- A record is preferred over an index signature.
  at: type Flags = { [Name in "debug" | "verbose"]: boolean };
- An index signature is preferred over a record.
  at: type Scores = Record<string, number>;

## [@typescript-eslint/consistent-return](../docs/lint/rules/typescript/consistent-return.md)

- Function `findUser` expected no return value.
  at: return { id };
- Expected to return a value at the end of function `label`.
  at: function label(count: number) {

## [@typescript-eslint/consistent-type-assertions](../docs/lint/rules/typescript/consistent-type-assertions.md)

- Use 'as HTMLInputElement' instead of `<HTMLInputElement>`.
  at: const input = <HTMLInputElement>document.querySelector("input");
- Do not use any type assertions.
  at: const input = document.querySelector("input") as HTMLInputElement;
- Always prefer const x: T = { ... }.
  at: const user = { name: "Ada" } as User;
- Always prefer const x: T[] = [ ... ].
  at: const ports = [3000, 3001] as number[];

## [@typescript-eslint/consistent-type-definitions](../docs/lint/rules/typescript/consistent-type-definitions.md)

- Use an `interface` instead of a `type`.
  at: type User = {
- Use a `type` instead of an `interface`.
  at: interface User {

## [@typescript-eslint/consistent-type-exports](../docs/lint/rules/typescript/consistent-type-exports.md)

- All exports in the declaration are only used as types. Use `export type`.
  at: export { User };
- All exports in the declaration are only used as types. Use `export type`.
  at: export { User } from "./models";
- All exports in the declaration are only used as types. Use `export type`.
  at: export * from "./models";
- Type export User is not a value and should be exported using `export type`.
  at: export { User, admin };

## [@typescript-eslint/consistent-type-imports](../docs/lint/rules/typescript/consistent-type-imports.md)

- All imports in the declaration are only used as types. Use `import type`.
  at: import { User } from "./models";
- Imports `User` are only used as type.
  at: import { User, createUser } from "./models";
- Use an `import` instead of an `import type`.
  at: import type { User } from "./models";
- `import()` type annotations are forbidden.
  at: export type Users = import("./models").User[];

## [@typescript-eslint/default-param-last](../docs/lint/rules/typescript/default-param-last.md)

- Default parameters should be last.
  at: function connect(port = 3000, host: string) {}
- Default parameters should be last.
  at: function connect(port?: number, host: string) {}
- Default parameters should be last.
  at: constructor(private retries = 3, private url: string) {}

## [@typescript-eslint/dot-notation](../docs/lint/rules/typescript/dot-notation.md)

- [`name`] is better written in dot notation.
  at: console.log(user["name"]);
- .class is a syntax error.
  at: console.log(styles.class, styles["default"]);
- [`host`] is better written in dot notation.
  at: console.log(env["host"], env["PORT"]);

## [@typescript-eslint/explicit-function-return-type](../docs/lint/rules/typescript/explicit-function-return-type.md)

- Missing return type on function.
  at: function total(prices: number[]) {
- Missing return type on function.
  at: const isEmpty = (items: string[]) => items.length === 0;
- Missing return type on function.
  at: size() {
- Missing return type on function.
  at: const multiplyBy = (factor: number) => (value: number): number => value * factor;
- Missing return type on function.
  at: const load = () => "load";
- Missing return type on function.
  at: const first = <T,>(items: T[]) => items[0];

## [@typescript-eslint/explicit-member-accessibility](../docs/lint/rules/typescript/explicit-member-accessibility.md)

- Missing accessibility modifier on class property balance.
  at: balance = 0;
- Missing accessibility modifier on method definition constructor.
  at: constructor(readonly owner: string) {}
- Missing accessibility modifier on parameter property owner.
  at: constructor(readonly owner: string) {}
- Public accessibility modifier on class property balance.
  at: public balance = 0;
- Public accessibility modifier on parameter property owner.
  at: constructor(public readonly owner: string) {}

## [@typescript-eslint/explicit-module-boundary-types](../docs/lint/rules/typescript/explicit-module-boundary-types.md)

- Missing return type on function.
  at: export function parsePrice(text) {
- Argument `text` should be typed.
  at: export function parsePrice(text) {
- Argument `value` should be typed with a non-any type.
  at: export function log(value: any): void {
- Missing return type on function.
  at: const isEmpty = (items: string[]) => items.length === 0;
- Argument `items` should be typed.
  at: export const isEmpty: Check = items => items.length === 0;
- Missing return type on function.
  at: export const isEmpty: Check = items => items.length === 0;
- Missing return type on function.
  at: export function double(value: number | string) {

## [@typescript-eslint/init-declarations](../docs/lint/rules/typescript/init-declarations.md)

- Variable `discount` should be initialized on declaration.
  at: let discount: number;
- Variable `discount` should not be initialized on declaration.
  at: let discount = 0;
- Variable `i` should not be initialized on declaration.
  at: for (let i = 0; i < 3; i++) {

## [@typescript-eslint/max-params](../docs/lint/rules/typescript/max-params.md)

- Function `createUser` has too many parameters (4). Maximum allowed is 3.
  at: function createUser(name: string, email: string, isAdmin: boolean, isActive: boolean) {
- Function has too many parameters (2). Maximum allowed is 1.
  at: type Add = (left: number, right: number) => number;
- Function `move` has too many parameters (4). Maximum allowed is 3.
  at: function move(this: void, x: number, y: number, z: number) {}
- Function `move` has too many parameters (4). Maximum allowed is 3.
  at: function move(this: Window, x: number, y: number, z: number) {}

## [@typescript-eslint/member-ordering](../docs/lint/rules/typescript/member-ordering.md)

- Member constructor should be declared before all public instance method definitions.
  at: constructor() {}
- Member elapsed should be declared before all public instance method definitions.
  at: private elapsed = 0;
- Member x should be declared before member y.
  at: x: number;
- Member item10 should be declared before member item2.
  at: item10: string;
- Member nickname should be declared after all required members.
  at: nickname?: string;

## [@typescript-eslint/method-signature-style](../docs/lint/rules/typescript/method-signature-style.md)

- Shorthand method signature is forbidden. Use a function property instead.
  at: save(user: string): void;
- Function property signature is forbidden. Use a method shorthand instead.
  at: save: (user: string) => void;

## [@typescript-eslint/naming-convention](../docs/lint/rules/typescript/naming-convention.md)

- Variable name `user_name` must match one of the following formats: camelCase, UPPER_CASE
  at: const user_name = "ada";
- Function name `Load_user` must match one of the following formats: camelCase
  at: function Load_user() {}
- Interface name `user_record` must match one of the following formats: PascalCase
  at: interface user_record {}
- Variable name `active` must have one of the following prefixes: is, has
  at: const active = true;
- Interface name `IUser` must not match the RegExp: /^I[A-Z]/u
  at: interface IUser {}
- Class Property name `entries` must have one leading underscore(s).
  at: private entries = new Map();
- Object Literal Property name `Content-Type` must match one of the following formats: camelCase
  at: const headers = { "Content-Type": "text/plain" };

## [@typescript-eslint/no-array-constructor](../docs/lint/rules/typescript/no-array-constructor.md)

- The array literal notation [] is preferable.
  at: const sizes = new Array(10, 20, 30);
- The array literal notation [] is preferable.
  at: const names = Array();

## [@typescript-eslint/no-array-delete](../docs/lint/rules/typescript/no-array-delete.md)

- Using the `delete` operator with an array expression is unsafe.
  at: delete items[1]; // ["a", <empty>, "c"], length 3

## [@typescript-eslint/no-base-to-string](../docs/lint/rules/typescript/no-base-to-string.md)

- `user` will use Object's default stringification format (`[object Object]`) when stringified.
  at: console.log(`Hello, ${user}`);
- `user` will use Object's default stringification format (`[object Object]`) when stringified.
  at: console.log("Hello, " + user);
- Using `join()` for [user] will use Object's default stringification format (`[object Object]`) when stringified.
  at: console.log([user].join(", "));
- `value` may use Object's default stringification format (`[object Object]`) when stringified.
  at: return `Got ${value}`;

## [@typescript-eslint/no-confusing-non-null-assertion](../docs/lint/rules/typescript/no-confusing-non-null-assertion.md)

- Confusing combination of non-null assertion and equality test like `a! == b`, which looks very similar to `a !== b`.
  at: const isSame = user! == "ada";
- Confusing combination of non-null assertion and assignment like `a! = b`, which looks very similar to `a != b`.
  at: user! = "grace";
- Confusing combination of non-null assertion and `in` operator like `a! in b`, which might be misinterpreted as `!(a in b)`.
  at: const isCached = user! in cache;

## [@typescript-eslint/no-confusing-void-expression](../docs/lint/rules/typescript/no-confusing-void-expression.md)

- Placing a void expression inside another expression is forbidden. Move it to its own statement instead.
  at: const result = log("saved");
- Returning a void expression from an arrow function shorthand is forbidden. Please add braces to the arrow function.
  at: const onSave = () => log("saved");
- Returning a void expression from a function is forbidden. Please remove the `return` statement.
  at: return log(error.message);
- Void expressions returned from an arrow function shorthand must be marked explicitly with the `void` operator.
  at: const onSave = () => log("saved");

## [@typescript-eslint/no-deprecated](../docs/lint/rules/typescript/no-deprecated.md)

- `getUser` is deprecated. Use `fetchUser` instead.
  at: getUser(1);
- `legacy` is deprecated.
  at: return options.legacy;
- `substr` is deprecated. A legacy feature for browser compatibility
  at: const year = "2026-01-01".substr(0, 4);
- `load` is deprecated. Pass a number.
  at: load("1");

## [@typescript-eslint/no-dupe-class-members](../docs/lint/rules/typescript/no-dupe-class-members.md)

- Duplicate name `save`.
  at: save() {

## [@typescript-eslint/no-duplicate-enum-values](../docs/lint/rules/typescript/no-duplicate-enum-values.md)

- Duplicate enum member value 1.
  at: Enabled = 1,
- Duplicate enum member value red.
  at: Crimson = "red",

## [@typescript-eslint/no-duplicate-type-constituents](../docs/lint/rules/typescript/no-duplicate-type-constituents.md)

- Union type constituent is duplicated with string.
  at: type Id = string | number | string;
- Union type constituent is duplicated with Name.
  at: type Label = Name | string;
- Intersection type constituent is duplicated with { x: number }.
  at: type Point = { x: number } & { x: number };
- Explicit undefined is unnecessary on an optional parameter.
  at: function greet(name?: string | undefined) {}

## [@typescript-eslint/no-dynamic-delete](../docs/lint/rules/typescript/no-dynamic-delete.md)

- Do not delete dynamically computed property keys.
  at: delete sessions[userId];

## [@typescript-eslint/no-empty-function](../docs/lint/rules/typescript/no-empty-function.md)

- Unexpected empty function `onClose`.
  at: function onClose() {}
- Unexpected empty method `flush`.
  at: flush() {}

## [@typescript-eslint/no-empty-interface](../docs/lint/rules/typescript/no-empty-interface.md)

- An empty interface is equivalent to `{}`.
  at: interface Options {}
- An interface declaring no members is equivalent to its supertype.
  at: interface Admin extends User {}

## [@typescript-eslint/no-empty-object-type](../docs/lint/rules/typescript/no-empty-object-type.md)

- The `{}` ("empty object") type allows any non-nullish value, including literals like `0` and `""`. If that's what you want, disable this lint rule with an inline comment or configure the `allowObjectTypes` rule option. If you want a type meaning "any object", you probably want `object` instead. If you want a type meaning "any value", you probably want `unknown` instead.
  at: let settings: {} = 42; // no type error
- An empty interface declaration allows any non-nullish value, including literals like `0` and `""`. If that's what you want, disable this lint rule with an inline comment or configure the `allowInterfaces` rule option. If you want a type meaning "any object", you probably want `object` instead. If you want a type meaning "any value", you probably want `unknown` instead.
  at: interface Props {}
- An empty interface declaration allows any non-nullish value, including literals like `0` and `""`. If that's what you want, disable this lint rule with an inline comment or configure the `allowInterfaces` rule option. If you want a type meaning "any object", you probably want `object` instead. If you want a type meaning "any value", you probably want `unknown` instead.
  at: interface HeaderState {}

## [@typescript-eslint/no-explicit-any](../docs/lint/rules/typescript/no-explicit-any.md)

- Unexpected any. Specify a different type.
  at: function parse(text: string): any {
- Unexpected any. Specify a different type.
  at: function log(message: any) {

## [@typescript-eslint/no-extra-non-null-assertion](../docs/lint/rules/typescript/no-extra-non-null-assertion.md)

- Forbidden extra non-null assertion.
  at: return user!!.name;
- Forbidden extra non-null assertion.
  at: return items!?.length;

## [@typescript-eslint/no-extraneous-class](../docs/lint/rules/typescript/no-extraneous-class.md)

- Unexpected class with only static properties.
  at: export class MathUtils {
- Unexpected empty class.
  at: class Placeholder {}
- Unexpected class with only a constructor.
  at: class Startup {

## [@typescript-eslint/no-floating-promises](../docs/lint/rules/typescript/no-floating-promises.md)

- Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicitly marked as ignored with the `void` operator.
  at: save("draft");
- Promises must be awaited, end with a call to .catch, or end with a call to .then with a rejection handler.
  at: void save("draft");

## [@typescript-eslint/no-for-in-array](../docs/lint/rules/typescript/no-for-in-array.md)

- For-in loops over arrays skips holes, returns indices as strings, and may visit the prototype chain or other enumerable properties. Use a more robust iteration method such as for-of or array.forEach instead.
  at: for (const i in prices) {
- For-in loops over arrays skips holes, returns indices as strings, and may visit the prototype chain or other enumerable properties. Use a more robust iteration method such as for-of or array.forEach instead.
  at: for (const key in links) {

## [@typescript-eslint/no-generated-empty-object-type](../docs/lint/rules/typescript/no-generated-empty-object-type.md)

- This type resolves to `{}`, the empty object type. This was likely not intentional.
  at: type Rest = Omit<User, "name">;
- This type resolves to `{}`, the empty object type. This was likely not intentional.
  at: type Value = NonNullable<unknown>;
- This type resolves to `{}`, the empty object type. This was likely not intentional.
  at: type Rest = Omit<User, "name"> & {};

## [@typescript-eslint/no-implied-eval](../docs/lint/rules/typescript/no-implied-eval.md)

- Implied eval. Consider passing a function.
  at: setTimeout("refresh()", 1000);
- Implied eval. Consider passing a function.
  at: globalThis.setInterval(code, 1000);
- Implied eval. Do not use the Function constructor to create functions.
  at: const add = new Function("a", "b", "return a + b");

## [@typescript-eslint/no-import-type-side-effects](../docs/lint/rules/typescript/no-import-type-side-effects.md)

- TypeScript will only remove the inline type specifiers which will leave behind a side effect import at runtime. Convert this to a top-level type qualifier to properly remove the entire import.
  at: import { type User, type Role } from "./models";

## [@typescript-eslint/no-inferrable-types](../docs/lint/rules/typescript/no-inferrable-types.md)

- Type number trivially inferred from a number literal, remove type annotation.
  at: const retries: number = 3;
- Type RegExp trivially inferred from a RegExp literal, remove type annotation.
  at: const pattern: RegExp = /\d+/;
- Type string trivially inferred from a string literal, remove type annotation.
  at: function greet(name: string = "world") {}
- Type boolean trivially inferred from a boolean literal, remove type annotation.
  at: isOpen: boolean = false;

## [@typescript-eslint/no-invalid-this](../docs/lint/rules/typescript/no-invalid-this.md)

- Unexpected `this`.
  at: console.log(this.label);
- Unexpected `this`.
  at: this.startedAt = Date.now();

## [@typescript-eslint/no-invalid-void-type](../docs/lint/rules/typescript/no-invalid-void-type.md)

- void is only valid as a return type or generic type argument.
  at: let result: void;
- void is not valid as a constituent in a union type
  at: function log(message: string | void) {}
- void is only valid as a return type or generic type argument.
  at: type Listener = (event: void) => void;
- void is only valid as a return type.
  at: async function save(): Promise<void> {}
- Array may not have void as a type argument.
  at: const results: Array<void> = [];
- void is only valid as a return type or generic type argument.
  at: function now(this: void) {

## [@typescript-eslint/no-loop-func](../docs/lint/rules/typescript/no-loop-func.md)

- Function declared in a loop contains unsafe references to variable(s) `i`.
  at: handlers.push(() => console.log(i)); // 3, 3, 3
- Function declared in a loop contains unsafe references to variable(s) `total`.
  at: totals.push(() => total); // 35, 35, 35

## [@typescript-eslint/no-loss-of-precision](../docs/lint/rules/typescript/no-loss-of-precision.md)

- This number literal will lose precision at runtime.
  at: const orderId = 9007199254740993; // stored as 9007199254740992
- This number literal will lose precision at runtime.
  at: const limit = 2e999; // stored as Infinity

## [@typescript-eslint/no-magic-numbers](../docs/lint/rules/typescript/no-magic-numbers.md)

- No magic number: 0.2.
  at: return price + price * 0.2;
- No magic number: 1.
  at: Active = 1,
- No magic number: 2.
  at: type Level = 2 | 3;
- No magic number: 3.
  at: type Level = 2 | 3;
- No magic number: 0.
  at: type First = [string, number][0];
- No magic number: 4.
  at: readonly retries = 4;
- No magic number: 5000.
  at: readonly timeout = 5000;
- Number constants declarations must use `const`.
  at: let timeout = 5000;
- No magic number: 5000.
  at: const config = { timeout: 5000 };
- No magic number: 3000.
  at: config.timeout = 3000;

## [@typescript-eslint/no-meaningless-void-operator](../docs/lint/rules/typescript/no-meaningless-void-operator.md)

- void operator shouldn't be used on void; it should convey that a return value is being ignored
  at: void log("saved");
- void operator is useless here; it should only discard a call's return value
  at: void count;
- void operator shouldn't be used on never; it should convey that a return value is being ignored
  at: void fail("no config");

## [@typescript-eslint/no-misused-new](../docs/lint/rules/typescript/no-misused-new.md)

- Class cannot have method named `new`.
  at: new(): Client;
- Interfaces cannot be constructed, only classes.
  at: new (): Session;
- Interfaces cannot be constructed, only classes.
  at: constructor(): void;

## [@typescript-eslint/no-misused-promises](../docs/lint/rules/typescript/no-misused-promises.md)

- Expected non-Promise value in a boolean conditional.
  at: if (isAdmin(ids[0])) {
- Promise returned in function argument where a void return was expected.
  at: ids.forEach(async id => {
- Expected a non-Promise value to be spread in an object.
  at: return { id: ids[0], ...load(ids[0]) };
- Expected a non-Promise value to be returned.
  at: const admins = ["ada", "lin"].filter(async id => await isAdmin(id));
- Promise-returning function provided to attribute where a void return was expected.
  at: const form = <form onSubmit={save} />;
- Expected non-Promise value in a boolean conditional.
  at: if (cached("total")) {

## [@typescript-eslint/no-misused-spread](../docs/lint/rules/typescript/no-misused-spread.md)

- Using the spread operator on Promise in an object can cause unexpected behavior. Did you forget to await the promise?
  at: const user = { ...loadUser() };
- Using the spread operator on a Map in an object will result in an empty object. Did you mean to use `Object.fromEntries(map)` instead?
  at: const access = { ...roles };
- Using the spread operator on an array in an object will result in a list of indices.
  at: const labels = { ...tags };
- Using the spread operator on class instances will lose their class prototype.
  at: const copy = { ...new Cart() };
- Using the spread operator on a string can mishandle special characters, as can `.split("")`. `...` produces Unicode code points, which will decompose complex emojis into individual emojis .split("") produces UTF-16 code units, which breaks rich characters in many languages Consider using `Intl.Segmenter` for locale-aware string decomposition. Otherwise, if you don't need to preserve emojis or other non-Ascii characters, disable this lint rule on this line or configure the `allow` rule option.
  at: return [...name];

## [@typescript-eslint/no-mixed-enums](../docs/lint/rules/typescript/no-mixed-enums.md)

- Mixing number and string enums can be confusing.
  at: Archived = "archived",
- Mixing number and string enums can be confusing.
  at: Green = 1,

## [@typescript-eslint/no-namespace](../docs/lint/rules/typescript/no-namespace.md)

- ES2015 module syntax is preferred over namespaces.
  at: namespace Format {
- ES2015 module syntax is preferred over namespaces.
  at: declare namespace Charts {

## [@typescript-eslint/no-non-null-asserted-nullish-coalescing](../docs/lint/rules/typescript/no-non-null-asserted-nullish-coalescing.md)

- The nullish coalescing operator is designed to handle undefined and null - using a non-null assertion is not needed.
  at: const theme = settings.theme! ?? "light";
- The nullish coalescing operator is designed to handle undefined and null - using a non-null assertion is not needed.
  at: const user = findUser("42")! ?? { name: "guest" };

## [@typescript-eslint/no-non-null-asserted-optional-chain](../docs/lint/rules/typescript/no-non-null-asserted-optional-chain.md)

- Optional chain expressions can return undefined by design - using a non-null assertion is unsafe and wrong.
  at: const name: string = user?.name!;
- Optional chain expressions can return undefined by design - using a non-null assertion is unsafe and wrong.
  at: const city: string = (user?.address?.city)!;

## [@typescript-eslint/no-non-null-assertion](../docs/lint/rules/typescript/no-non-null-assertion.md)

- Forbidden non-null assertion.
  at: const form = document.querySelector("form")!;
- Forbidden non-null assertion.
  at: form.title = users.get(id)!.name;

## [@typescript-eslint/no-redeclare](../docs/lint/rules/typescript/no-redeclare.md)

- `total` is already defined.
  at: var total = item;
- `process` is already defined as a built-in global variable.
  at: /* global process */
- `Options` is already defined.
  at: interface Options {
- `Level` is already defined.
  at: enum Level {

## [@typescript-eslint/no-redundant-type-constituents](../docs/lint/rules/typescript/no-redundant-type-constituents.md)

- `draft` is overridden by string in this union type.
  at: type Status = "draft" | "published" | string;
- `published` is overridden by string in this union type.
  at: type Status = "draft" | "published" | string;
- `any` overrides all other types in this union type.
  at: type Payload = { id: number } | any;
- `never` is overridden by other types in this union type.
  at: type Result = string | never;
- `unknown` overrides all other types in this union type.
  at: function send(body: unknown | string) {}
- 0 is overridden by number in this union type.
  at: type Key = Id | 0;
- `User` is an `error` type that acts as `any` and overrides all other types in this union type.
  at: type Owner = User | string;

## [@typescript-eslint/no-require-imports](../docs/lint/rules/typescript/no-require-imports.md)

- A `require()` style import is forbidden.
  at: const path = require("node:path");
- A `require()` style import is forbidden.
  at: import fs = require("node:fs");

## [@typescript-eslint/no-restricted-imports](../docs/lint/rules/typescript/no-restricted-imports.md)

- `moment` import is restricted from being used. Use Temporal instead.
  at: import moment from "moment";
- `moment` import is restricted from being used. Use Temporal instead.
  at: import legacy = require("moment");
- `moment` import is restricted from being used. Use Temporal instead.
  at: export { duration } from "moment";
- `./server/db` import is restricted from being used.
  at: import { query, type User } from "./server/db";
- `useLayoutEffect` import from `react` is restricted.
  at: import { useLayoutEffect } from "react";
- `@shop/billing/stripe` import is restricted from being used by a pattern.
  at: import { charge } from "@shop/billing/stripe";

## [@typescript-eslint/no-restricted-types](../docs/lint/rules/typescript/no-restricted-types.md)

- Don't use `LegacyUser` as a type. Use Account instead.
  at: function greet(user: LegacyUser) {
- Don't use `Record` as a type.
  at: let scores: Record<string, number>;
- Don't use `Record` as a type.
  at: let flags: Record<string, boolean>;
- Don't use `Record<string,any>` as a type. Use unknown.
  at: let body: Record<string, any>;

## [@typescript-eslint/no-shadow](../docs/lint/rules/typescript/no-shadow.md)

- `timeout` is already declared in the upper scope on line 1 column 7.
  at: const timeout = 50;
- `Item` is already declared in the upper scope on line 1 column 6.
  at: function first<Item>(items: Item[]) {
- `Low` is already declared in the upper scope on line 6 column 7.
  at: Low,
- `Array` is already a global variable.
  at: function first(Array: string[]) {
- `port` is already declared in the upper scope on line 6 column 7.
  at: const port = 3000;
- `id` is already declared in the upper scope on line 1 column 7.
  at: type Lookup = (id: number) => string;

## [@typescript-eslint/no-this-alias](../docs/lint/rules/typescript/no-this-alias.md)

- Unexpected aliasing of `this` to local variable.
  at: const self = this;
- Unexpected aliasing of members of `this` to local variables.
  at: const { seconds } = this;
- Unexpected aliasing of `this` to local variable.
  at: const that = this;

## [@typescript-eslint/no-type-alias](../docs/lint/rules/typescript/no-type-alias.md)

- Type aliases are not allowed.
  at: type UserId = string;
- Type literals are not allowed.
  at: type User = {
- Type callbacks are not allowed.
  at: type OnSave = (user: User) => void;
- Type aliases are not allowed.
  at: type Status = "draft";

## [@typescript-eslint/no-unnecessary-boolean-literal-compare](../docs/lint/rules/typescript/no-unnecessary-boolean-literal-compare.md)

- This expression unnecessarily compares a boolean value to a boolean instead of using it directly.
  at: return isOwner === true && isLocked === false;
- This expression unnecessarily compares a nullable boolean value to true instead of using it directly.
  at: if (isPinned === true) {
- This expression unnecessarily compares a nullable boolean value to false instead of using the ?? operator to provide a default.
  at: if (isPinned === false) {

## [@typescript-eslint/no-unnecessary-condition](../docs/lint/rules/typescript/no-unnecessary-condition.md)

- Unnecessary conditional, value is always truthy.
  at: if (user.tags) {
- Unnecessary conditional, expected left-hand side of `??` operator to be possibly null or undefined.
  at: const name = user.name ?? "anonymous";
- Unnecessary optional chain on a non-nullish value.
  at: return user?.name + name;
- Unnecessary conditional, the types have no overlap.
  at: return name === undefined ? "Hello" : `Hello, ${name}`;
- Unnecessary conditional, value is always truthy.
  at: const named = users.filter(user => user);
- Unnecessary conditional, expression already has the type being checked by the type guard.
  at: if (isString(name)) {

## [@typescript-eslint/no-unnecessary-parameter-property-assignment](../docs/lint/rules/typescript/no-unnecessary-parameter-property-assignment.md)

- This assignment is unnecessary since it is already assigned by a parameter property.
  at: this.name = name;

## [@typescript-eslint/no-unnecessary-qualifier](../docs/lint/rules/typescript/no-unnecessary-qualifier.md)

- Qualifier is unnecessary since `Circle` is in scope.
  at: export const unit: Shapes.Circle = { radius: 1 };
- Qualifier is unnecessary since `Low` is in scope.
  at: Default = Level.Low,

## [@typescript-eslint/no-unnecessary-template-expression](../docs/lint/rules/typescript/no-unnecessary-template-expression.md)

- Template literal expression is unnecessary and can be simplified.
  at: const title = `${name}`;
- Template literal expression is unnecessary and can be simplified.
  at: const size = `${width}${"px"}`;
- Template literal expression is unnecessary and can be simplified.
  at: const retries = `retries: ${3}`;
- Template literal expression is unnecessary and can be simplified.
  at: type Size = `${number}${"px"}`;

## [@typescript-eslint/no-unnecessary-type-arguments](../docs/lint/rules/typescript/no-unnecessary-type-arguments.md)

- This is the default value for this type parameter, so it can be omitted.
  at: const labels: Store<string> = new Store<string>();
- This is the default value for this type parameter, so it can be omitted.
  at: class TagStore extends Store<string> {}

## [@typescript-eslint/no-unnecessary-type-assertion](../docs/lint/rules/typescript/no-unnecessary-type-assertion.md)

- This assertion is unnecessary since it does not change the type of the expression.
  at: const name = user.name as string;
- This assertion is unnecessary since it does not change the type of the expression.
  at: const length = user.name!.length;
- This assertion is unnecessary since the receiver accepts the original type of the expression.
  at: const email: string | undefined = user.email!;
- This assertion is unnecessary since it does not change the type of the expression.
  at: const retries = 3 as const;

## [@typescript-eslint/no-unnecessary-type-constraint](../docs/lint/rules/typescript/no-unnecessary-type-constraint.md)

- Constraining the generic type `Item` to `unknown` does nothing and is unnecessary.
  at: function first<Item extends unknown>(items: Item[]) {
- Constraining the generic type `Value` to `any` does nothing and is unnecessary.
  at: class Box<Value extends any> {
- Constraining the generic type `Right` to `unknown` does nothing and is unnecessary.
  at: type Pair<Left, Right extends unknown> = [Left, Right];

## [@typescript-eslint/no-unnecessary-type-conversion](../docs/lint/rules/typescript/no-unnecessary-type-conversion.md)

- Passing a string to String() does not change the type or value of the string.
  at: const label = String(name);
- Calling a string's .toString() method does not change the type or value of the string.
  at: const title = name.toString() + ":";
- Using the unary + operator on a number does not change the type or value of the number.
  at: const total = +count;
- Using !! on a boolean does not change the type or value of the boolean.
  at: const open = !!isOpen;

## [@typescript-eslint/no-unnecessary-type-parameters](../docs/lint/rules/typescript/no-unnecessary-type-parameters.md)

- Type parameter Message is used only once in the function signature.
  at: function log<Message>(message: Message): void {
- Type parameter Item is used only once in the function signature.
  at: function size<Item extends { length: number }>(item: Item): number {
- Type parameter Data is used only once in the function signature.
  at: function load<Data>(key: string): Data {

## [@typescript-eslint/no-unsafe-argument](../docs/lint/rules/typescript/no-unsafe-argument.md)

- Unsafe argument of type `any` assigned to a parameter of type `number`.
  at: resize(config.width, 100);
- Unsafe spread of an `any` type.
  at: resize(...config.size);
- Unsafe argument of type `Set<any>` assigned to a parameter of type `Set<string>`.
  at: addTags(new Set<any>());

## [@typescript-eslint/no-unsafe-assignment](../docs/lint/rules/typescript/no-unsafe-assignment.md)

- Unsafe assignment of an `any` value.
  at: const config = JSON.parse("{}");
- Unsafe assignment of an `any` value.
  at: const port: number = JSON.parse("8080");
- Unsafe object destructuring of a property with an `any` value.
  at: const { host } = JSON.parse("{}") as { host: any };
- Unsafe assignment of type `Set<any>` to a variable of type `Set<string>`.
  at: const tags: Set<string> = new Set<any>();

## [@typescript-eslint/no-unsafe-call](../docs/lint/rules/typescript/no-unsafe-call.md)

- Unsafe call of an `any` typed value.
  at: plugin();
- Unsafe call of an `any` typed value.
  at: plugin.setup();
- Unsafe construction of an `any` typed value.
  at: new plugin.Worker();
- Unsafe call of a `Function` typed value.
  at: handler();

## [@typescript-eslint/no-unsafe-declaration-merging](../docs/lint/rules/typescript/no-unsafe-declaration-merging.md)

- Unsafe declaration merging between classes and interfaces.
  at: interface User {
- Unsafe declaration merging between classes and interfaces.
  at: class User {}

## [@typescript-eslint/no-unsafe-enum-assignment](../docs/lint/rules/typescript/no-unsafe-enum-assignment.md)

- The value assigned here does not have a shared enum type with the expected enum `Status`.
  at: let current: Status = 1;
- This mutation can produce a value outside of the expected enum `Status`.
  at: current++;
- The argument passed here does not have a shared enum type with the expected enum `Status`.
  at: setStatus(0);
- The computed key used here does not have a shared enum type with the expected enum `Status`.
  at: console.log(labels[0]);
- The value asserted here does not have a shared enum type with the expected enum `Status`.
  at: const parsed = Number("1") as Status;
- The value assigned here does not have a shared enum type with the expected enum `Status`.
  at: const all: Status[] = [Status.Open, 1];

## [@typescript-eslint/no-unsafe-enum-comparison](../docs/lint/rules/typescript/no-unsafe-enum-comparison.md)

- The two values in this comparison do not have a shared enum type.
  at: if (status === 1) {
- The two values in this comparison do not have a shared enum type.
  at: if (color === "red") {
- The case statement does not have a shared enum type with the switch predicate.
  at: case 0:

## [@typescript-eslint/no-unsafe-function-type](../docs/lint/rules/typescript/no-unsafe-function-type.md)

- The `Function` type accepts any function-like value. Prefer explicitly defining any function parameters and return type.
  at: function onChange(listener: Function) {
- The `Function` type accepts any function-like value. Prefer explicitly defining any function parameters and return type.
  at: interface Handler extends Function {

## [@typescript-eslint/no-unsafe-member-access](../docs/lint/rules/typescript/no-unsafe-member-access.md)

- Unsafe member access .user on an `any` value.
  at: return response.user.name;
- Computed name [key] resolves to an `any` value.
  at: return prices[key];
- Unsafe member access .name on an `any` value.
  at: return response?.user.name;

## [@typescript-eslint/no-unsafe-return](../docs/lint/rules/typescript/no-unsafe-return.md)

- Unsafe return of a value of type `any`.
  at: return JSON.parse(text);
- Unsafe return of a value of type `Promise<any>`.
  at: return response.json();
- Unsafe return of type `Set<any>` from function with return type `Set<string>`.
  at: return new Set<any>();

## [@typescript-eslint/no-unsafe-type-assertion](../docs/lint/rules/typescript/no-unsafe-type-assertion.md)

- Unsafe type assertion: type `number` is more narrow than the original type.
  at: return value as number;
- Unsafe assertion from `any` detected: consider using type guards or a safer assertion.
  at: const config = JSON.parse("{}") as Config;
- Unsafe assertion to `any` detected: consider using a more specific type to ensure safety.
  at: const loose = config as any;

## [@typescript-eslint/no-unsafe-unary-minus](../docs/lint/rules/typescript/no-unsafe-unary-minus.md)

- Argument of unary negation should be assignable to number | bigint but is string instead.
  at: return -amount;
- Argument of unary negation should be assignable to number | bigint but is string | number instead.
  at: return -offset;

## [@typescript-eslint/no-unused-expressions](../docs/lint/rules/typescript/no-unused-expressions.md)

- Expected an assignment or function call and instead saw an expression.
  at: user.save;
- Expected an assignment or function call and instead saw an expression.
  at: user.name === "admin";
- Expected an assignment or function call and instead saw an expression.
  at: user?.name;
- Expected an assignment or function call and instead saw an expression.
  at: user.name!;
- Expected an assignment or function call and instead saw an expression.
  at: user && user.save;
- Expected an assignment or function call and instead saw an expression.
  at: user && user.update();
- Expected an assignment or function call and instead saw an expression.
  at: user?.isNew ? user.create() : user?.update();
- Expected an assignment or function call and instead saw an expression.
  at: <p>Saved</p>;

## [@typescript-eslint/no-unused-private-class-members](../docs/lint/rules/typescript/no-unused-private-class-members.md)

- Private class member `#size` is defined but never used.
  at: #size = 0;
- Private class member `hits` is defined but never used.
  at: private hits = 0;
- Private class member `limit` is defined but never used.
  at: constructor(private limit: number) {}

## [@typescript-eslint/no-unused-vars](../docs/lint/rules/typescript/no-unused-vars.md)

- `readFile` is defined but never used.
  at: import { readFile } from "node:fs/promises";
- `Options` is defined but never used.
  at: interface Options {
- `attempts` is assigned a value but never used.
  at: attempts = attempts + 1;
- `retry` is defined but never used.
  at: function retry() {}
- `defaults` is assigned a value but only used as a type.
  at: const defaults = { port: 3000 };
- `value` is defined but never used.
  at: export const doubled = [1, 2, 3].map((value, index) => index * 2);
- `_event` is defined but never used. Allowed unused args must match /^unused/u.
  at: export function onMessage(_event: string) {}
- `_port` is marked as ignored but is used. Used vars must not match /^_/u.
  at: const _port = 3000;

## [@typescript-eslint/no-use-before-define](../docs/lint/rules/typescript/no-use-before-define.md)

- `limit` was used before it was defined.
  at: console.log(limit);
- `start` was used before it was defined.
  at: start(Mode.Fast);
- `Mode` was used before it was defined.
  at: start(Mode.Fast);
- `limit` was used before it was defined.
  at: return count >= limit;
- `User` was used before it was defined.
  at: let current: User;

## [@typescript-eslint/no-useless-constructor](../docs/lint/rules/typescript/no-useless-constructor.md)

- Useless constructor.
  at: constructor() {}
- Useless constructor.
  at: constructor(message: string) {

## [@typescript-eslint/no-useless-default-assignment](../docs/lint/rules/typescript/no-useless-default-assignment.md)

- Default value is useless because the property is not optional.
  at: function greet({ name = "guest" }: { name: string }) {
- Default value is useless because the parameter is not optional.
  at: const doubled = [1, 2, 3].map((value = 0) => value * 2);
- Default value is useless because the property is not optional.
  at: const [x = 0] = point;
- Default value is useless because it is undefined. Optional parameters are already undefined by default.
  at: function connect(port = undefined) {}
- Default value is useless because it is undefined. Optional propertys are already undefined by default.
  at: const { host = undefined } = { host: "localhost" };
- Using `= undefined` to make a parameter optional adds unnecessary runtime logic.
  at: function connect(port: number | undefined = undefined) {}
- This rule requires the `strictNullChecks` compiler option to be turned on to function correctly.
  at: const port = 3000;

## [@typescript-eslint/no-useless-empty-export](../docs/lint/rules/typescript/no-useless-empty-export.md)

- Empty export does nothing and can be removed.
  at: export {};

## [@typescript-eslint/no-var-requires](../docs/lint/rules/typescript/no-var-requires.md)

- Require statement not part of import statement.
  at: const fs = require("node:fs");
- Require statement not part of import statement.
  at: const join = require("node:path").join;
- Require statement not part of import statement.
  at: register(require("./plugin"));
- Require statement not part of import statement.
  at: const data = require("../data.json");

## [@typescript-eslint/no-wrapper-object-types](../docs/lint/rules/typescript/no-wrapper-object-types.md)

- Prefer using the primitive `string` as a type name, rather than the upper-cased `String`.
  at: function repeat(text: String, times: Number): String {
- Prefer using the primitive `number` as a type name, rather than the upper-cased `Number`.
  at: function repeat(text: String, times: Number): String {
- Prefer using the primitive `object` as a type name, rather than the upper-cased `Object`.
  at: function keysOf(record: Object) {

## [@typescript-eslint/non-nullable-type-assertion-style](../docs/lint/rules/typescript/non-nullable-type-assertion-style.md)

- Use a ! assertion to more succinctly remove null and undefined from the type.
  at: return names.get(id) as string;

## [@typescript-eslint/only-throw-error](../docs/lint/rules/typescript/only-throw-error.md)

- Expected an error object to be thrown.
  at: if (!path) throw "path is required";
- Expected an error object to be thrown.
  at: if (status === 404) throw { status };
- Do not throw undefined.
  at: throw undefined;
- Expected an error object to be thrown.
  at: throw reason;
- Expected an error object to be thrown.
  at: throw error;

## [@typescript-eslint/parameter-properties](../docs/lint/rules/typescript/parameter-properties.md)

- Property name should be declared as a class property.
  at: constructor(private name: string) {}
- Property name should be declared as a parameter property.
  at: private name: string;
- Property id should be declared as a class property.
  at: constructor(private readonly id: number) {}

## [@typescript-eslint/prefer-as-const](../docs/lint/rules/typescript/prefer-as-const.md)

- Expected a `const` instead of a literal type assertion.
  at: let theme = "dark" as "dark";
- Expected a `const` assertion instead of a literal type annotation.
  at: let retries: 3 = 3;
- Expected a `const` assertion instead of a literal type annotation.
  at: method: "GET" = "GET";

## [@typescript-eslint/prefer-destructuring](../docs/lint/rules/typescript/prefer-destructuring.md)

- Use object destructuring.
  at: const name = user.name;
- Use array destructuring.
  at: const first = items[0];
- Use object destructuring.
  at: email = user.email;
- Use object destructuring.
  at: const label = user.name;
- Use object destructuring.
  at: const best = scores[0];
- Use object destructuring.
  at: const name: string = user.name;

## [@typescript-eslint/prefer-enum-initializers](../docs/lint/rules/typescript/prefer-enum-initializers.md)

- The value of the member `Draft` should be explicitly defined.
  at: Draft,
- The value of the member `Published` should be explicitly defined.
  at: Published,
- The value of the member `Archived` should be explicitly defined.
  at: Archived,

## [@typescript-eslint/prefer-find](../docs/lint/rules/typescript/prefer-find.md)

- Prefer .find(...) instead of .filter(...)[0].
  at: const admin = users.filter(user => user.admin)[0];
- Prefer .find(...) instead of .filter(...)[0].
  at: const guest = users.filter(user => !user.admin).at(0);

## [@typescript-eslint/prefer-for-of](../docs/lint/rules/typescript/prefer-for-of.md)

- Expected a `for-of` loop instead of a `for` loop with this simple iteration.
  at: for (let i = 0; i < items.length; i++) {

## [@typescript-eslint/prefer-function-type](../docs/lint/rules/typescript/prefer-function-type.md)

- Interface only has a call signature, you should use a function type instead.
  at: (event: Event): void;
- Type literal only has a call signature, you should use a function type instead.
  at: function listen(callback: { (event: Event): void }) {}
- `this` refers to the function type `Chain`, did you intend to use a generic `this` parameter like `<Self>(this: Self, ...) => Self` instead?
  at: (step: string): this;

## [@typescript-eslint/prefer-includes](../docs/lint/rules/typescript/prefer-includes.md)

- Use `includes()` method instead.
  at: if (tags.indexOf("draft") !== -1) return false;
- Use `includes()` method instead.
  at: if (path.indexOf("/private/") >= 0) return false;
- Use `String#includes()` method with a string instead.
  at: return /admin/.test(path);

## [@typescript-eslint/prefer-literal-enum-member](../docs/lint/rules/typescript/prefer-literal-enum-member.md)

- Explicit enum value must only be a literal value (string or number).
  at: Session = `${prefix}:session`,
- Explicit enum value must only be a literal value (string or number).
  at: Length = "session".length,
- Explicit enum value must only be a literal value (string or number).
  at: Total = 1 + 2,
- Explicit enum value must only be a literal value (string or number).
  at: Read = 1 << 0,
- Explicit enum value must only be a literal value (string or number).
  at: Write = 1 << 1,
- Explicit enum value must only be a literal value (string or number).
  at: All = Read | Write,
- Explicit enum value must only be a literal value (string or number) or a bitwise expression.
  at: Admin = base | 1,

## [@typescript-eslint/prefer-namespace-keyword](../docs/lint/rules/typescript/prefer-namespace-keyword.md)

- Use `namespace` instead of `module` to declare custom TypeScript modules.
  at: module Shapes {
- Use `namespace` instead of `module` to declare custom TypeScript modules.
  at: declare module Vendor {

## [@typescript-eslint/prefer-nullish-coalescing](../docs/lint/rules/typescript/prefer-nullish-coalescing.md)

- Prefer using nullish coalescing operator (`??`) instead of a logical or (`||`), as it is a safer operator.
  at: const port = options.port || 3000;
- Prefer using nullish coalescing operator (`??`) instead of a ternary expression, as it is simpler to read.
  at: const host = options.host !== null ? options.host : "localhost";
- Prefer using nullish coalescing operator (`??=`) instead of a logical assignment (`||=`), as it is a safer operator.
  at: options.name ||= "default";
- Prefer using nullish coalescing operator (`??=`) instead of an assignment expression, as it is simpler to read.
  at: if (!options.tags) {
- Prefer using nullish coalescing operator (`??`) instead of a logical or (`||`), as it is a safer operator.
  at: if (title || subtitle) {
- Prefer using nullish coalescing operator (`??`) instead of a logical or (`||`), as it is a safer operator.
  at: return count || 3;

## [@typescript-eslint/prefer-optional-chain](../docs/lint/rules/typescript/prefer-optional-chain.md)

- Prefer using an optional chain expression instead, as it's more concise and easier to read.
  at: const city = user && user.profile && user.profile.city;
- Prefer using an optional chain expression instead, as it's more concise and easier to read.
  at: if (!user || !user.profile) return;
- Prefer using an optional chain expression instead, as it's more concise and easier to read.
  at: return (user.profile || {}).refresh;
- Prefer using an optional chain expression instead, as it's more concise and easier to read.
  at: return name && name.length;

## [@typescript-eslint/prefer-promise-reject-errors](../docs/lint/rules/typescript/prefer-promise-reject-errors.md)

- Expected the Promise rejection reason to be an Error.
  at: if (!url) return Promise.reject("missing url");
- Expected the Promise rejection reason to be an Error.
  at: if (url === "/") return Promise.reject();
- Expected the Promise rejection reason to be an Error.
  at: reject(reason);
- Expected the Promise rejection reason to be an Error.
  at: return Promise.reject(error);

## [@typescript-eslint/prefer-readonly](../docs/lint/rules/typescript/prefer-readonly.md)

- Member `entries` is never reassigned; mark it as `readonly`.
  at: private entries = new Map<string, string>();
- Member `#limit` is never reassigned; mark it as `readonly`.
  at: #limit = 100;
- Member `name` is never reassigned; mark it as `readonly`.
  at: private name: string;
- Member `ttl: number` is never reassigned; mark it as `readonly`.
  at: constructor(name: string, private ttl: number) {
- Member `id` is never reassigned; mark it as `readonly`.
  at: private id: string;
- Member `onClick` is never reassigned; mark it as `readonly`.
  at: private onClick = () => {

## [@typescript-eslint/prefer-readonly-parameter-types](../docs/lint/rules/typescript/prefer-readonly-parameter-types.md)

- Parameter should be a read only type.
  at: function total(prices: number[]) {}
- Parameter should be a read only type.
  at: function rename(user: { name: string }) {}
- Parameter should be a read only type.
  at: function names(users: readonly { name: string }[]) {}
- Parameter should be a read only type.
  at: function format(date: Date) {}
- Parameter should be a read only type.
  at: rows.forEach(row => console.log(row.length));
- Parameter should be a read only type.
  at: function flush(store: Store) {}

## [@typescript-eslint/prefer-reduce-type-parameter](../docs/lint/rules/typescript/prefer-reduce-type-parameter.md)

- Unnecessary assertion: Array#reduce accepts a type parameter for the default value.
  at: }, {} as Record<string, number>);
- Unnecessary assertion: Array#reduce accepts a type parameter for the default value.
  at: return words.reduce((result, word) => result.concat(word.length), [] as number[]);

## [@typescript-eslint/prefer-regexp-exec](../docs/lint/rules/typescript/prefer-regexp-exec.md)

- Use the `RegExp#exec()` method instead.
  at: return text.match(/v(\d+)/) ?? text.match("latest");

## [@typescript-eslint/prefer-return-this-type](../docs/lint/rules/typescript/prefer-return-this-type.md)

- Use `this` type instead.
  at: where(condition: string): Query {
- Use `this` type instead.
  at: limit = (count: number): Query => this;

## [@typescript-eslint/prefer-string-starts-ends-with](../docs/lint/rules/typescript/prefer-string-starts-ends-with.md)

- Use `String#startsWith` method instead.
  at: return path.indexOf("/api") === 0;
- Use `String#startsWith` method instead.
  at: return name[0] === ".";
- Use the `String#endsWith` method instead.
  at: return file.slice(-3) === ".ts" || /\.tsx$/.test(file);

## [@typescript-eslint/prefer-ts-expect-error](../docs/lint/rules/typescript/prefer-ts-expect-error.md)

- Use `@ts-expect-error` to ensure an error is actually being suppressed.
  at: // @ts-ignore: `retries` is missing from the package's types

## [@typescript-eslint/promise-function-async](../docs/lint/rules/typescript/promise-function-async.md)

- Functions that return promises must be async.
  at: function loadUser(id: string) {
- Functions that return promises must be async. Consider adding an explicit return type annotation if the function is intended to return a union of promise and non-promise types.
  at: const cached = (hit?: string) => hit ?? Promise.resolve("miss");
- Functions that return promises must be async.
  at: function parse(text: string): unknown {
- Functions that return promises must be async.
  at: function start() {

## [@typescript-eslint/related-getter-setter-pairs](../docs/lint/rules/typescript/related-getter-setter-pairs.md)

- `get()` type should be assignable to its equivalent `set()` type.
  at: get value(): string | undefined;

## [@typescript-eslint/require-array-sort-compare](../docs/lint/rules/typescript/require-array-sort-compare.md)

- Require `compare` argument.
  at: prices.sort(); // [100, 20, 5]
- Require `compare` argument.
  at: const sorted = prices.toSorted();
- Require `compare` argument.
  at: names.sort();

## [@typescript-eslint/require-await](../docs/lint/rules/typescript/require-await.md)

- Async function `total` has no `await` expression.
  at: async function total(prices: number[]) {
- Async arrow function `log` has no `await` expression.
  at: const log = async (message: string) => {

## [@typescript-eslint/restrict-plus-operands](../docs/lint/rules/typescript/restrict-plus-operands.md)

- Invalid operand for a `+` operation. Operands must each be a number or string, allowing a string + any of: `any`, `boolean`, `null`, `RegExp`, `undefined`. Got `{ name: string; }`.
  at: const label = "User: " + user;
- Invalid operand for a `+` operation. Operands must each be a number or string, allowing a string + any of: `any`, `boolean`, `null`, `RegExp`, `undefined`. Got `string[]`.
  at: const list = "Tags: " + tags;
- Numeric `+` operations must either be both bigints or both numbers. Got `bigint` + `number`.
  at: const next = size + 1;
- Operands of `+` operations must be a number or string. Got `string` + `number`.
  at: const a = "Items: " + count;
- Invalid operand for a `+` operation. Operands must each be a number or string. Got `boolean`.
  at: const b = "Done: " + done;
- Invalid operand for a `+` operation. Operands must each be a number or string. Got `string | undefined`.
  at: const c = "Name: " + name;
- Invalid operand for a `+` operation. Operands must each be a number or string, allowing a string + any of: `any`, `boolean`, `null`, `RegExp`, `undefined`. Got `string[]`.
  at: log += ["started"];

## [@typescript-eslint/restrict-template-expressions](../docs/lint/rules/typescript/restrict-template-expressions.md)

- Invalid type `{ name: string; }` of template literal expression.
  at: console.log(`Hello ${user}`); // Hello [object Object]
- Invalid type `Promise<string>` of template literal expression.
  at: console.log(`Hello ${loadName()}`); // Hello [object Promise]
- Invalid type `string | undefined` of template literal expression.
  at: return `Hello ${name}`;

## [@typescript-eslint/return-await](../docs/lint/rules/typescript/return-await.md)

- Returning an awaited promise is required in this context.
  at: return save(data);
- Returning an awaited promise is not allowed in this context.
  at: return await save("draft");
- Returning an awaited promise is required in this context.
  at: return db.query("SELECT name FROM users");
- Returning an awaited promise is required in this context.
  at: return save("draft");

## [@typescript-eslint/sort-type-constituents](../docs/lint/rules/typescript/sort-type-constituents.md)

- Union type Status constituents must be sorted.
  at: type Status = "open" | "closed" | "merged";
- Union type Id constituents must be sorted.
  at: type Id = null | string | UserId;
- Intersection type Props constituents must be sorted.
  at: type Props = WithStyle & WithChildren;
- Union type Key constituents must be sorted.
  at: type Key = "alt" | "Shift";

## [@typescript-eslint/strict-boolean-expressions](../docs/lint/rules/typescript/strict-boolean-expressions.md)

- Unexpected nullable number value in conditional. Please handle the nullish/zero/NaN cases explicitly.
  at: if (width) {
- Unexpected nullable string value in conditional. Please handle the nullish/empty cases explicitly.
  at: const heading = title || "Untitled"; // replaces ""
- Unexpected object value in conditional. The condition is always true.
  at: if (items) {
- Unexpected nullable number value in array predicate return type. Please handle the nullish/zero/NaN cases explicitly.
  at: const known = sizes.filter(size => size); // drops 0 too
- Unexpected any value in conditional. An explicit comparison or type conversion is required.
  at: if (raw) console.log(raw);
- Unexpected value in conditional. A boolean expression is required.
  at: if (id) console.log(id);
- Unexpected number value in conditional. An explicit zero/NaN check is required.
  at: if (items.length) {
- Unexpected string value in conditional. An explicit empty string check is required.
  at: return query ? `Results for ${query}` : "All";

## [@typescript-eslint/strict-void-return](../docs/lint/rules/typescript/strict-void-return.md)

- Async function used in a context where a void function is expected.
  at: onChange(async value => {
- Value returned in a context where a void return is expected.
  at: onChange(value => history.push(value));
- Value returned in a context where a void return is expected.
  at: return history.length;
- Async function used in a context where a void function is expected.
  at: async setup() {
- Value returned in a context where a void return is expected.
  at: onMessage(text => JSON.parse(text));

## [@typescript-eslint/switch-exhaustiveness-check](../docs/lint/rules/typescript/switch-exhaustiveness-check.md)

- Switch is not exhaustive. Cases not matched: `merged`
  at: switch (status) {
- Switch is not exhaustive. Cases not matched: `closed` | `merged`
  at: switch (status) {
- The switch statement is exhaustive, so the default case is unnecessary.
  at: default:
- Switch is not exhaustive. Cases not matched: default
  at: switch (code) {

## [@typescript-eslint/triple-slash-reference](../docs/lint/rules/typescript/triple-slash-reference.md)

- Do not use a triple slash reference for ./globals.d.ts, use `import` style instead.
  at: /// <reference path="./globals.d.ts" />
- Do not use a triple slash reference for lodash, use `import` style instead.
  at: /// <reference types="lodash" />
- Do not use a triple slash reference for dom, use `import` style instead.
  at: /// <reference lib="dom" />
- Do not use a triple slash reference for bun, use `import` style instead.
  at: /// <reference types="bun" />

## [@typescript-eslint/typedef](../docs/lint/rules/typescript/typedef.md)

- Expected name to have a type annotation.
  at: function greet(name) {
- Expected value to have a type annotation.
  at: const double = value => value * 2;
- Expected retries to have a type annotation.
  at: const retries = 3;
- Expected log to have a type annotation.
  at: const log = (message: string) => console.log(message);
- Expected a type annotation.
  at: const [first] = [1, 2];
- Expected a type annotation.
  at: const { name } = { name: "Ada" };
- Expected count to have a type annotation.
  at: count = 0;
- Expected verbose to have a type annotation.
  at: verbose;

## [@typescript-eslint/unbound-method](../docs/lint/rules/typescript/unbound-method.md)

- A method that is not declared with `this: void` may cause unintentional scoping of `this` when separated from its object. Consider using an arrow function or explicitly `.bind()`ing the method to avoid calling the method with an unintended `this` value. If a function does not access `this`, it can be annotated with `this: void`.
  at: const greet = user.greet;
- A method that is not declared with `this: void` may cause unintentional scoping of `this` when separated from its object. Consider using an arrow function or explicitly `.bind()`ing the method to avoid calling the method with an unintended `this` value. If a function does not access `this`, it can be annotated with `this: void`.
  at: const { greet: hello } = user;
- A method that is not declared with `this: void` may cause unintentional scoping of `this` when separated from its object. Consider using an arrow function or explicitly `.bind()`ing the method to avoid calling the method with an unintended `this` value. If a function does not access `this`, it can be annotated with `this: void`.
  at: setTimeout(user.greet, 100);
- A method that is not declared with `this: void` may cause unintentional scoping of `this` when separated from its object. Consider using an arrow function or explicitly `.bind()`ing the method to avoid calling the method with an unintended `this` value. If a function does not access `this`, it can be annotated with `this: void`.
  at: const ids = [1, 2, 3].map(Id.next);

## [@typescript-eslint/unified-signatures](../docs/lint/rules/typescript/unified-signatures.md)

- These overloads can be combined into one signature taking `string | number`.
  at: function find(id: number): void;
- These overloads can be combined into one signature with an optional parameter.
  at: log(message: string, level: number): void;

## [@typescript-eslint/use-unknown-in-catch-callback-variable](../docs/lint/rules/typescript/use-unknown-in-catch-callback-variable.md)

- Prefer the safe `: unknown` for a `catch` callback variable.
  at: save().catch(error => {
- Prefer the safe `: unknown` for a `catch` callback variable.
  at: save().catch((error: Error) => {
- Prefer the safe `: unknown` for a `then` rejection callback variable. The thrown error may be nullable, or may not have the expected shape.
  at: ({ message }) => console.error(message),
