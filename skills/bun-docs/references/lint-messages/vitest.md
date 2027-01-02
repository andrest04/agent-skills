# Lint messages: vitest

Messages that bun lint reports for the examples on each rule page, with the line they point to.

## [vitest/consistent-each-for](../docs/lint/rules/vitest/consistent-each-for.md)

- `test` can not be used with `.each` to create parameterized test.
  at: test.each([

## [vitest/consistent-test-filename](../docs/lint/rules/vitest/consistent-test-filename.md)

- The file user.spec.ts is a test file, but its name does not match the expected pattern.
  at: import { expect, test } from "vitest";
- The file user.test.ts is a test file, but its name does not match the expected pattern.
  at: import { test } from "vitest";
- The file user.ts is a test file, but its name does not match the expected pattern.
  at: import { test } from "vitest";

## [vitest/consistent-test-it](../docs/lint/rules/vitest/consistent-test-it.md)

- Enforce `test` and `it` usage conventions
  at: it("adds", () => {
- Enforce `test` and `it` usage conventions
  at: test("goes below zero", () => {
- Enforce `test` and `it` usage conventions
  at: it.skip("adds", () => {
- Enforce `test` and `it` usage conventions
  at: it("goes below zero", () => {

## [vitest/consistent-vitest-vi](../docs/lint/rules/vitest/consistent-vitest-vi.md)

- The vitest function accessor used is not allowed
  at: import { expect, test, vitest } from "vitest";
- The vitest function accessor used is not allowed
  at: const listener = vitest.fn();
- The vitest function accessor used is not allowed
  at: import { vi } from "vitest";
- The vitest function accessor used is not allowed
  at: vi.useFakeTimers();

## [vitest/expect-expect](../docs/lint/rules/vitest/expect-expect.md)

- Test has no assertions
  at: test("parses the port", () => {
- Test has no assertions
  at: test("creates a user", () => {
- Test has no assertions
  at: afterEach(() => {

## [vitest/hoisted-apis-on-top](../docs/lint/rules/vitest/hoisted-apis-on-top.md)

- Hoisted API cannot be used in a runtime location in this file.
  at: vi.mock("./database");
- Hoisted API cannot be used in a runtime location in this file.
  at: export const mocks = vi.hoisted(() => ({ send: vi.fn() }));

## [vitest/max-expects](../docs/lint/rules/vitest/max-expects.md)

- Enforces a maximum number assertion calls in a test body.
  at: expect(user.createdAt).toBeInstanceOf(Date);
- Enforces a maximum number assertion calls in a test body.
  at: expect(url.path).toBe("/docs");

## [vitest/max-nested-describe](../docs/lint/rules/vitest/max-nested-describe.md)

- Enforces a maximum depth to nested describe calls.
  at: describe("with a coupon", () => {

## [vitest/no-alias-methods](../docs/lint/rules/vitest/no-alias-methods.md)

- Unexpected alias `toBeCalledWith`
  at: expect(save).toBeCalledWith("draft");

## [vitest/no-commented-out-tests](../docs/lint/rules/vitest/no-commented-out-tests.md)

- Some tests appear to be inside comments.
  at: // test("rounds down", () => {
- Some tests appear to be inside comments.
  at: /*

## [vitest/no-conditional-expect](../docs/lint/rules/vitest/no-conditional-expect.md)

- Unexpected conditional expect
  at: expect(error).toBeInstanceOf(SyntaxError);
- Unexpected conditional expect
  at: expect(error.code).toBe("ENOENT");
- Unexpected conditional expect
  at: expect(admin.name).toBe("Ada");

## [vitest/no-conditional-in-test](../docs/lint/rules/vitest/no-conditional-in-test.md)

- Avoid having conditionals in tests.
  at: const expected = user.admin ? "Admin" : "Member";
- Avoid having conditionals in tests.
  at: if (process.platform === "win32") {
- Avoid having conditionals in tests.
  at: test.skipIf(process.env.CI || process.platform === "win32")("finds the home directory", () => {

## [vitest/no-conditional-tests](../docs/lint/rules/vitest/no-conditional-tests.md)

- Avoid having conditionals in tests
  at: if (process.platform === "linux") {
- Avoid having conditionals in tests
  at: if (process.env.DATABASE_URL) {

## [vitest/no-disabled-tests](../docs/lint/rules/vitest/no-disabled-tests.md)

- Disabled test suite
  at: describe.skip("checkout", () => {
- Disabled test
  at: test.skip("applies the coupon", () => {
- Test is missing function argument
  at: test("refunds the order");

## [vitest/no-duplicate-hooks](../docs/lint/rules/vitest/no-duplicate-hooks.md)

- Duplicate `beforeEach` in describe block.
  at: beforeEach(() => {

## [vitest/no-focused-tests](../docs/lint/rules/vitest/no-focused-tests.md)

- Unexpected focused test.
  at: test.only("adds", () => {
- Unexpected focused test.
  at: describe.only("subtraction", () => {

## [vitest/no-hooks](../docs/lint/rules/vitest/no-hooks.md)

- Do not use setup or teardown hooks.
  at: beforeEach(() => {
- Do not use setup or teardown hooks.
  at: beforeAll(() => {

## [vitest/no-identical-title](../docs/lint/rules/vitest/no-identical-title.md)

- Test title is used multiple times in the same describe block.
  at: test("reads a number", () => {
- Describe block title is used multiple times in the same describe block.
  at: describe("cart", () => {

## [vitest/no-import-node-test](../docs/lint/rules/vitest/no-import-node-test.md)

- Do not import from `node:test`
  at: import { describe, it } from "node:test";
- Do not import from `node:test`
  at: export { test } from "node:test";

## [vitest/no-importing-vitest-globals](../docs/lint/rules/vitest/no-importing-vitest-globals.md)

- Do not `import`/`require` global functions from `vitest`.
  at: import { describe, expect, it } from "vitest";
- Do not `import`/`require` global functions from `vitest`.
  at: const { expect, test } = require("vitest");

## [vitest/no-interpolation-in-snapshots](../docs/lint/rules/vitest/no-interpolation-in-snapshots.md)

- Do not use string interpolation inside of snapshots
  at: expect(user).toMatchInlineSnapshot(`
- Do not use string interpolation inside of snapshots
  at: expect(() => load(path)).toThrowErrorMatchingInlineSnapshot(`"cannot read ${path}"`);

## [vitest/no-large-snapshots](../docs/lint/rules/vitest/no-large-snapshots.md)

- Snapshot is too long.
  at: expect(loadUser(1)).toMatchInlineSnapshot(`
- Snapshot is too long.
  at: expect(roles()).toMatchInlineSnapshot(`

## [vitest/no-mocks-import](../docs/lint/rules/vitest/no-mocks-import.md)

- Mocks should not be manually imported from a `__mocks__` directory.
  at: import { sendEmail } from "./__mocks__/mailer";
- Mocks should not be manually imported from a `__mocks__` directory.
  at: const { sendEmail } = require("../__mocks__/mailer");

## [vitest/no-restricted-matchers](../docs/lint/rules/vitest/no-restricted-matchers.md)

- Use of `toBeTruthy` is disallowed
  at: expect(user.active).toBeTruthy();
- Use of `resolves.toEqual` is disallowed
  at: await expect(loadUser(1)).resolves.toEqual({ id: 1 });
- Use of `resolves.not.toBeNull` is disallowed
  at: await expect(loadUser(2)).resolves.not.toBeNull();

## [vitest/no-restricted-vi-methods](../docs/lint/rules/vitest/no-restricted-vi-methods.md)

- Pass a fake as an argument instead
  at: vi.mock("./mailer");

## [vitest/no-standalone-expect](../docs/lint/rules/vitest/no-standalone-expect.md)

- `expect` must be inside of a test block.
  at: expect(cart.items).toHaveLength(0);
- `expect` must be inside of a test block.
  at: expect(cart.total).toBe(0);

## [vitest/no-test-prefixes](../docs/lint/rules/vitest/no-test-prefixes.md)

- Use `it.only` instead.
  at: fit("adds", () => {
- Use `test.skip` instead.
  at: xtest("subtracts", () => {
- Use `describe.skip` instead.
  at: xdescribe("division", () => {});
- Use `it.skip.each` instead.
  at: xit.each([1, 2, 3])("%i is positive", n => {

## [vitest/no-test-return-statement](../docs/lint/rules/vitest/no-test-return-statement.md)

- Jest tests should not return a value
  at: return expect(total).toBe(3);
- Jest tests should not return a value
  at: return expect(sum([1, 2])).toBe(3);

## [vitest/no-unneeded-async-expect-function](../docs/lint/rules/vitest/no-unneeded-async-expect-function.md)

- Unnecessary async function wrapper
  at: await expect(async () => {
- Unnecessary async function wrapper
  at: await expect(async () => await saveUser({ name: "" })).rejects.toThrow();

## [vitest/padding-around-after-all-blocks](../docs/lint/rules/vitest/padding-around-after-all-blocks.md)

- Missing padding before afterAll block
  at: afterAll(() => db.close());
- Missing padding before afterAll block
  at: afterAll(() => server.stop());
- Missing padding before afterAll block
  at: afterAll(() => removeTempFiles());

## [vitest/padding-around-test-blocks](../docs/lint/rules/vitest/padding-around-test-blocks.md)

- Missing padding before test block
  at: test("starts empty", () => {
- Missing padding before test block
  at: test.skip("adds an item", () => {

## [vitest/prefer-called-exactly-once-with](../docs/lint/rules/vitest/prefer-called-exactly-once-with.md)

- Prefer `toHaveBeenCalledExactlyOnceWith` over `toHaveBeenCalledOnce` and `toHaveBeenCalledWith` on the same target.
  at: expect(save).toHaveBeenCalledOnce();

## [vitest/prefer-called-once](../docs/lint/rules/vitest/prefer-called-once.md)

- The use of `toBeCalledTimes(1)` and `toHaveBeenCalledTimes(1)` is discouraged.
  at: expect(listener).toHaveBeenCalledTimes(1);

## [vitest/prefer-called-times](../docs/lint/rules/vitest/prefer-called-times.md)

- Use `toBeCalledTimes(1)` or `toHaveBeenCalledTimes(1)` instead of `toBeCalledOnce()` or `toHaveBeenCalledOnce()`
  at: expect(request).toHaveBeenCalledOnce();

## [vitest/prefer-called-with](../docs/lint/rules/vitest/prefer-called-with.md)

- Suggest using `toBeCalledWith()` or `toHaveBeenCalledWith()`.
  at: expect(send).toHaveBeenCalled();

## [vitest/prefer-comparison-matcher](../docs/lint/rules/vitest/prefer-comparison-matcher.md)

- Suggest using the built-in comparison matchers
  at: expect(price < 100).toBe(true);
- Suggest using the built-in comparison matchers
  at: expect(price < 0).toBe(false);
- Suggest using the built-in comparison matchers
  at: expect(renewed.expiresAt > current.expiresAt).toBe(true);

## [vitest/prefer-describe-function-title](../docs/lint/rules/vitest/prefer-describe-function-title.md)

- Title description can not have the same content as a imported function name.
  at: describe("slugify", () => {
- Title description can not have the same content as a imported function name.
  at: describe(slugify.name, () => {});

## [vitest/prefer-each](../docs/lint/rules/vitest/prefer-each.md)

- Enforce using `each` rather than manual loops
  at: for (const [input, expected] of cases) {

## [vitest/prefer-equality-matcher](../docs/lint/rules/vitest/prefer-equality-matcher.md)

- Suggest using the built-in equality matchers.
  at: expect(session.userId === user.id).toBe(true);
- Suggest using the built-in equality matchers.
  at: expect(user.role !== "admin").toBe(true);

## [vitest/prefer-expect-assertions](../docs/lint/rules/vitest/prefer-expect-assertions.md)

- This test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression.
  at: test("rejects a wrong password", async () => {
- This argument should be a number.
  at: expect.assertions("1");
- This test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression.
  at: test("emits the saved user", () => {

## [vitest/prefer-expect-resolves](../docs/lint/rules/vitest/prefer-expect-resolves.md)

- Prefer `await expect(...).resolves` over `expect(await ...)` syntax.
  at: expect(await loadUser(1)).toEqual({ id: 1, name: "Ada" });

## [vitest/prefer-expect-type-of](../docs/lint/rules/vitest/prefer-expect-type-of.md)

- Type assertions should be done using `toBeTypeOf`.
  at: expect(typeof user.name).toBe("string");
- Type assertions should be done using `toBeTypeOf`.
  at: expect(typeof user.save).not.toEqual("undefined");

## [vitest/prefer-hooks-in-order](../docs/lint/rules/vitest/prefer-hooks-in-order.md)

- Test hooks are not in a consistent order.
  at: beforeEach(() => {

## [vitest/prefer-hooks-on-top](../docs/lint/rules/vitest/prefer-hooks-on-top.md)

- Suggest having hooks before any test cases.
  at: beforeEach(() => {

## [vitest/prefer-import-in-mock](../docs/lint/rules/vitest/prefer-import-in-mock.md)

- Mocked modules must be dynamic imported.
  at: vi.mock("./api", async importOriginal => {
- Mocked modules must be dynamic imported.
  at: vi.doMock("./api");

## [vitest/prefer-importing-vitest-globals](../docs/lint/rules/vitest/prefer-importing-vitest-globals.md)

- Do not use Vitest global functions
  at: describe("cart", () => {

## [vitest/prefer-lowercase-title](../docs/lint/rules/vitest/prefer-lowercase-title.md)

- Enforce lowercase test names
  at: test("Adds an item", () => {
- Enforce lowercase test names
  at: bench("Sorts 1000 items", () => {
- Enforce lowercase test names
  at: describe("Checkout", () => {
- Enforce lowercase test names
  at: test("adds an Item", () => {});

## [vitest/prefer-mock-promise-shorthand](../docs/lint/rules/vitest/prefer-mock-promise-shorthand.md)

- Prefer mock resolved/rejected shorthands for promises.
  at: const fetchUser = vi.fn().mockReturnValue(Promise.resolve({ name: "Ada" }));
- Prefer mock resolved/rejected shorthands for promises.
  at: const saveUser = vi.fn().mockImplementationOnce(() => Promise.reject(new Error("offline")));

## [vitest/prefer-mock-return-shorthand](../docs/lint/rules/vitest/prefer-mock-return-shorthand.md)

- Mock functions that return simple values should use `mockReturnValue/mockReturnValueOnce`.
  at: const getPort = vi.fn().mockImplementation(() => 3000);
- Mock functions that return simple values should use `mockReturnValue/mockReturnValueOnce`.
  at: const getUser = vi.fn().mockImplementationOnce(() => {
- Mock functions that return simple values should use `mockReturnValue/mockReturnValueOnce`.
  at: const getUser = vi.fn().mockImplementation(() => createUser());

## [vitest/prefer-snapshot-hint](../docs/lint/rules/vitest/prefer-snapshot-hint.md)

- Snapshot is missing a hint.
  at: expect(renderMenu({ open: false })).toMatchSnapshot();
- Snapshot is missing a hint.
  at: expect(renderMenu({ open: true })).toMatchSnapshot();
- Snapshot hint must be a string literal.
  at: expect(createUser("Ada")).toMatchSnapshot({ id: expect.any(Number) });
- Snapshot hint must be a string literal.
  at: expect(createUser("Grace")).toMatchSnapshot(hint);
- Snapshot is missing a hint.
  at: expect(renderFooter()).toMatchSnapshot();

## [vitest/prefer-spy-on](../docs/lint/rules/vitest/prefer-spy-on.md)

- Suggest using `jest.spyOn()` or `vi.spyOn()`.
  at: Date.now = vi.fn(() => 1700000000000);
- Suggest using `jest.spyOn()` or `vi.spyOn()`.
  at: console.warn = vi.fn();

## [vitest/prefer-strict-boolean-matchers](../docs/lint/rules/vitest/prefer-strict-boolean-matchers.md)

- Use `toBe(true)` instead of `toBeTruthy`.
  at: expect(isValid("correct horse")).toBeTruthy();
- Use `toBe(false)` instead of `toBeFalsy`.
  at: expect(isValid("")).toBeFalsy();
- Use `toBe(true)` instead of `toBeTruthy`.
  at: expect(isValid("")).not.toBeTruthy();

## [vitest/prefer-strict-equal](../docs/lint/rules/vitest/prefer-strict-equal.md)

- Suggest using `toStrictEqual()`.
  at: expect(createUser("Ada")).toEqual({ name: "Ada" });

## [vitest/prefer-to-be](../docs/lint/rules/vitest/prefer-to-be.md)

- Use `toBe` when expecting primitive literals.
  at: expect(header.version).toEqual(2);
- Use `toBe` when expecting primitive literals.
  at: expect(header.name).toStrictEqual("config");
- Use `toBeNull` instead.
  at: expect(header.parent).toBe(null);
- Use `toBeUndefined` instead.
  at: expect(header.comment).not.toBeDefined();
- Use `toBeDefined` instead.
  at: expect(header.size).not.toBe(undefined);
- Use `toBeDefined` instead.
  at: expect(header.date).not.toBeUndefined();
- Use `toBeNaN` instead.
  at: expect(header.ratio).toEqual(NaN);

## [vitest/prefer-to-be-falsy](../docs/lint/rules/vitest/prefer-to-be-falsy.md)

- Use `toBeFalsy` instead.
  at: expect(cart.hasDiscount).toBe(false);
- Use `toBeFalsy` instead.
  at: expect(cart.isOpen).not.toEqual(false);

## [vitest/prefer-to-be-object](../docs/lint/rules/vitest/prefer-to-be-object.md)

- Prefer `toBeObject()` for object assertions
  at: expectTypeOf(config).toBeInstanceOf(Object);
- Prefer `toBeObject()` for object assertions
  at: expectTypeOf(config instanceof Object).toBeTruthy();
- Prefer `toBeObject()` for object assertions
  at: expectTypeOf(config.name instanceof Object).toBeFalsy();

## [vitest/prefer-to-be-truthy](../docs/lint/rules/vitest/prefer-to-be-truthy.md)

- Use `toBeTruthy` instead.
  at: expect(user.canDelete).toBe(true);
- Use `toBeTruthy` instead.
  at: expect(user.isBanned).not.toEqual(true);

## [vitest/prefer-to-contain](../docs/lint/rules/vitest/prefer-to-contain.md)

- Suggest using `toContain()`.
  at: expect(tags.includes("draft")).toBe(true);
- Suggest using `toContain()`.
  at: expect(tags.includes("published")).toEqual(false);

## [vitest/prefer-to-have-been-called-times](../docs/lint/rules/vitest/prefer-to-have-been-called-times.md)

- Prefer `toHaveBeenCalledTimes()` over `toHaveLength()` when asserting mock call counts
  at: expect(save.mock.calls).toHaveLength(2);

## [vitest/prefer-to-have-length](../docs/lint/rules/vitest/prefer-to-have-length.md)

- Suggest using `toHaveLength()`.
  at: expect(users.length).toBe(2);
- Suggest using `toHaveLength()`.
  at: expect(users[0].roles.length).not.toEqual(0);

## [vitest/prefer-todo](../docs/lint/rules/vitest/prefer-todo.md)

- Suggest using `test.todo`.
  at: test("rejects an expired token", () => {});
- Suggest using `test.todo`.
  at: test("refreshes the token");
- Suggest using `test.todo`.
  at: test.skip("logs out", function () {});

## [vitest/require-awaited-expect-poll](../docs/lint/rules/vitest/require-awaited-expect-poll.md)

- `expect.poll` must be awaited or returned
  at: expect.poll(() => status.text).toBe("Saved");
- `expect.element` must be awaited or returned
  at: expect.element(banner).toBeVisible();
- `expect.poll` must be awaited or returned
  at: test("hides the spinner", () => expect.poll(() => spinner.hidden).toBe(true));
- `expect.poll` must be awaited or returned
  at: expect.poll(() => title.saved).toBe(true),
- `expect.poll` must be awaited or returned
  at: expect.poll(() => body.saved).toBe(true),

## [vitest/require-hook](../docs/lint/rules/vitest/require-hook.md)

- Require setup and teardown code to be within a hook.
  at: let db = connect();
- Require setup and teardown code to be within a hook.
  at: db.seed(["ada", "grace"]);
- Require setup and teardown code to be within a hook.
  at: clearCache();
- Require setup and teardown code to be within a hook.
  at: expect.extend({ toBeUser });

## [vitest/require-local-test-context-for-concurrent-snapshots](../docs/lint/rules/vitest/require-local-test-context-for-concurrent-snapshots.md)

- Require local Test Context for concurrent snapshot tests
  at: expect(render("header")).toMatchSnapshot();
- Require local Test Context for concurrent snapshot tests
  at: expect(render("links")).toMatchSnapshot();

## [vitest/require-mock-type-parameters](../docs/lint/rules/vitest/require-mock-type-parameters.md)

- Missing type parameters on mock function call
  at: const findUser = vi.fn();
- Missing type parameters on mock function call
  at: const log = vi.fn((message: string) => {});
- Missing type parameters on mock function call
  at: const mailer = await vi.importActual("./mailer");

## [vitest/require-test-timeout](../docs/lint/rules/vitest/require-test-timeout.md)

- Test is missing a timeout.
  at: test("loads the report", async () => {
- Timeout must be a number.
  at: }, SLOW);
- Test options object is missing a `timeout` property.
  at: test("prints the report", { retry: 2 }, async () => {

## [vitest/require-to-throw-message](../docs/lint/rules/vitest/require-to-throw-message.md)

- Require a message for `toThrow`.
  at: expect(() => withdraw(-5)).toThrow();
- Require a message for `toThrowError`.
  at: expect(() => withdraw(-5)).toThrowError();
- Require a message for `toThrow`.
  at: await expect(transfer(-5)).rejects.toThrow();

## [vitest/require-top-level-describe](../docs/lint/rules/vitest/require-top-level-describe.md)

- Require test cases and hooks to be inside a `describe` block
  at: beforeEach(() => {
- Require test cases and hooks to be inside a `describe` block
  at: test("starts empty", () => {
- Require test cases and hooks to be inside a `describe` block
  at: describe("checkout", () => {

## [vitest/valid-describe-callback](../docs/lint/rules/vitest/valid-describe-callback.md)

- Describe requires name and callback arguments
  at: describe("cart"); // no callback
- Second argument must be a function
  at: describe("cart", "adds an item"); // not a function
- Unexpected argument(s) in describe callback
  at: describe("cart", (done) => {
- Unexpected return statement in describe callback
  at: return test("adds an item", () => {});
- Unexpected return statement in describe callback
  at: describe("cart", () => test("adds an item", () => {})); // returns the result of `test()`
- Second argument must be a function
  at: describe("cart", cartTests);

## [vitest/valid-expect](../docs/lint/rules/vitest/valid-expect.md)

- Expect must have a corresponding matcher call.
  at: expect(total(100)); // no matcher
- Matchers must be called to assert.
  at: expect(total(100)).toBe; // the matcher is not called
- Expect requires at least 1 argument
  at: expect().toBe(108); // no value
- Expect has an unknown modifier.
  at: expect(total(100)).never.toBe(0); // `never` is not a modifier
- Async assertions must be awaited.
  at: expect(loadUser(1)).resolves.toEqual({ id: 1 });
- Async assertions must be awaited.
  at: return expect(loadUser(-1)).rejects.toThrow("not found");
- Async assertions must be awaited.
  at: expect(loadUser(1)).toResolveWith({ id: 1 });
- Expect takes at most 1 argument
  at: expect(total(100), message).toBe(108);

## [vitest/valid-expect-in-promise](../docs/lint/rules/vitest/valid-expect-in-promise.md)

- Expect in a promise chain must be awaited or returned
  at: loadUser(1).then((user) => {
- Expect in a promise chain must be awaited or returned
  at: const check = loadUser(1).then((user) => {
- Expect in a promise chain is unreachable after a `return` statement
  at: loadUser(2).then((user) => {

## [vitest/valid-title](../docs/lint/rules/vitest/valid-title.md)

- Should not have duplicate prefix
  at: describe("describe cart", () => {
- Should not have an empty title
  at: test("", () => {});
- Should not have leading or trailing spaces
  at: test(" adds an item", () => {});
- Should not have duplicate prefix
  at: test("test removes an item", () => {});
- Title must be a string
  at: test(404, () => {});
- Title must be a string
  at: test(title, () => {});
- Should is not allowed in test title
  at: test("Should add an item", () => {});
- Do not end a title with a period
  at: test("adds an item.", () => {});
- it should match (?u)^should
  at: it("adds an item", () => {});

## [vitest/warn-todo](../docs/lint/rules/vitest/warn-todo.md)

- The use of `.todo` is not recommended.
  at: test.todo("refunds the order");
- The use of `.todo` is not recommended.
  at: describe.todo("checkout");
