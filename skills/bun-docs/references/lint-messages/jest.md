# Lint messages: jest

Messages that bun lint reports for the examples on each rule page, with the line they point to.

## [jest/consistent-test-it](../docs/lint/rules/jest/consistent-test-it.md)

- Enforce `test` and `it` usage conventions
  at: it("adds", () => {
- Enforce `test` and `it` usage conventions
  at: test("goes below zero", () => {
- Enforce `test` and `it` usage conventions
  at: it.skip("adds", () => {
- Enforce `test` and `it` usage conventions
  at: it("goes below zero", () => {

## [jest/expect-expect](../docs/lint/rules/jest/expect-expect.md)

- Test has no assertions
  at: test("parses the port", () => {
- Test has no assertions
  at: test.skip("parses the host", () => {
- Test has no assertions
  at: test("creates a user", () => {
- Test has no assertions
  at: afterEach(() => {

## [jest/max-expects](../docs/lint/rules/jest/max-expects.md)

- Enforces a maximum number assertion calls in a test body.
  at: expect(user.createdAt).toBeInstanceOf(Date);
- Enforces a maximum number assertion calls in a test body.
  at: expect(url.path).toBe("/docs");

## [jest/max-nested-describe](../docs/lint/rules/jest/max-nested-describe.md)

- Enforces a maximum depth to nested describe calls.
  at: describe("with a coupon", () => {

## [jest/no-alias-methods](../docs/lint/rules/jest/no-alias-methods.md)

- Unexpected alias `toBeCalledWith`
  at: expect(save).toBeCalledWith("draft");

## [jest/no-commented-out-tests](../docs/lint/rules/jest/no-commented-out-tests.md)

- Some tests appear to be inside comments.
  at: // test("rounds down", () => {
- Some tests appear to be inside comments.
  at: /*

## [jest/no-conditional-expect](../docs/lint/rules/jest/no-conditional-expect.md)

- Unexpected conditional expect
  at: expect(error).toBeInstanceOf(SyntaxError);
- Unexpected conditional expect
  at: expect(error.code).toBe("ENOENT");
- Unexpected conditional expect
  at: expect(admin.name).toBe("Ada");

## [jest/no-conditional-in-test](../docs/lint/rules/jest/no-conditional-in-test.md)

- Avoid having conditionals in tests.
  at: const expected = user.admin ? "Admin" : "Member";
- Avoid having conditionals in tests.
  at: if (process.platform === "win32") {

## [jest/no-confusing-set-timeout](../docs/lint/rules/jest/no-confusing-set-timeout.md)

- `jest.setTimeout` should be placed before any other jest methods.`jest.setTimeout` should only be called in a global scope
  at: jest.setTimeout(10_000);
- Do not call `jest.setTimeout` multiple times
  at: jest.setTimeout(10_000);

## [jest/no-deprecated-functions](../docs/lint/rules/jest/no-deprecated-functions.md)

- `jest.runTimersToTime` has been deprecated in favor of `jest.advanceTimersByTime`
  at: jest.runTimersToTime(1000);
- `jest.genMockFromModule` has been deprecated in favor of `jest.createMockFromModule`
  at: const api = jest.genMockFromModule("./api");

## [jest/no-disabled-tests](../docs/lint/rules/jest/no-disabled-tests.md)

- Disabled test suite
  at: describe.skip("checkout", () => {
- Disabled test
  at: xtest("applies the coupon", () => {
- Test is missing function argument
  at: test("refunds the order");

## [jest/no-done-callback](../docs/lint/rules/jest/no-done-callback.md)

- Function parameter(s) use the `done` argument
  at: test("reads the config", done => {

## [jest/no-duplicate-hooks](../docs/lint/rules/jest/no-duplicate-hooks.md)

- Duplicate `beforeEach` in describe block.
  at: beforeEach(() => {

## [jest/no-export](../docs/lint/rules/jest/no-export.md)

- Do not export from a test file.
  at: export function makeCart() {
- Do not export from a test file.
  at: export type Cart = ReturnType<typeof makeCart>;

## [jest/no-focused-tests](../docs/lint/rules/jest/no-focused-tests.md)

- Unexpected focused test.
  at: test.only("adds", () => {
- Unexpected focused test.
  at: fit("subtracts", () => {

## [jest/no-hooks](../docs/lint/rules/jest/no-hooks.md)

- Do not use setup or teardown hooks.
  at: beforeEach(() => {
- Do not use setup or teardown hooks.
  at: beforeAll(() => {

## [jest/no-identical-title](../docs/lint/rules/jest/no-identical-title.md)

- Test title is used multiple times in the same describe block.
  at: test("reads a number", () => {
- Describe block title is used multiple times in the same describe block.
  at: describe("cart", () => {

## [jest/no-interpolation-in-snapshots](../docs/lint/rules/jest/no-interpolation-in-snapshots.md)

- Do not use string interpolation inside of snapshots
  at: expect(user).toMatchInlineSnapshot(`
- Do not use string interpolation inside of snapshots
  at: expect(() => load(path)).toThrowErrorMatchingInlineSnapshot(`"cannot read ${path}"`);

## [jest/no-jasmine-globals](../docs/lint/rules/jest/no-jasmine-globals.md)

- "Illegal usage of jasmine global"
  at: jasmine.DEFAULT_TIMEOUT_INTERVAL = 5000;
- "Illegal usage of global spyOn"
  at: spyOn(db, "insert");
- `Illegal usage of `any``
  at: expect(db.insert).toHaveBeenCalledWith(jasmine.any(Object));
- `Illegal usage of `pending`,`
  at: pending();

## [jest/no-large-snapshots](../docs/lint/rules/jest/no-large-snapshots.md)

- Snapshot is too long.
  at: expect(loadUser(1)).toMatchInlineSnapshot(`
- Snapshot is too long.
  at: expect(roles()).toMatchInlineSnapshot(`

## [jest/no-mocks-import](../docs/lint/rules/jest/no-mocks-import.md)

- Mocks should not be manually imported from a `__mocks__` directory.
  at: import { sendEmail } from "./__mocks__/mailer";
- Mocks should not be manually imported from a `__mocks__` directory.
  at: const { sendEmail } = require("../__mocks__/mailer");

## [jest/no-restricted-jest-methods](../docs/lint/rules/jest/no-restricted-jest-methods.md)

- Pass the dependency in instead of spying on it
  at: const send = jest.spyOn(mailer, "send");
- Use of `advanceTimersByTime` is not allowed
  at: jest.advanceTimersByTime(1000);

## [jest/no-restricted-matchers](../docs/lint/rules/jest/no-restricted-matchers.md)

- Use of `toBeTruthy` is disallowed
  at: expect(user.active).toBeTruthy();
- Use of `resolves.toEqual` is disallowed
  at: await expect(loadUser(1)).resolves.toEqual({ id: 1 });
- Use of `resolves.not.toBeNull` is disallowed
  at: await expect(loadUser(2)).resolves.not.toBeNull();

## [jest/no-standalone-expect](../docs/lint/rules/jest/no-standalone-expect.md)

- `expect` must be inside of a test block.
  at: expect(cart.items).toHaveLength(0);
- `expect` must be inside of a test block.
  at: expect(cart.total).toBe(0);

## [jest/no-test-prefixes](../docs/lint/rules/jest/no-test-prefixes.md)

- Use `it.only` instead.
  at: fit("adds", () => {
- Use `test.skip` instead.
  at: xtest("subtracts", () => {
- Use `describe.skip` instead.
  at: xdescribe("division", () => {});
- Use `it.skip.each` instead.
  at: xit.each([1, 2, 3])("%i is positive", n => {

## [jest/no-test-return-statement](../docs/lint/rules/jest/no-test-return-statement.md)

- Jest tests should not return a value
  at: return expect(total).toBe(3);
- Jest tests should not return a value
  at: return expect(sum([1, 2])).toBe(3);

## [jest/no-unneeded-async-expect-function](../docs/lint/rules/jest/no-unneeded-async-expect-function.md)

- Unnecessary async function wrapper
  at: await expect(async () => {
- Unnecessary async function wrapper
  at: await expect(async () => await saveUser({ name: "" })).rejects.toThrow();

## [jest/no-untyped-mock-factory](../docs/lint/rules/jest/no-untyped-mock-factory.md)

- `jest.mock()` factories should not be used without an explicit type parameter.
  at: jest.mock("./mailer", () => ({

## [jest/padding-around-after-all-blocks](../docs/lint/rules/jest/padding-around-after-all-blocks.md)

- Missing padding before afterAll block
  at: afterAll(() => db.close());
- Missing padding before afterAll block
  at: afterAll(() => server.stop());
- Missing padding before afterAll block
  at: afterAll(() => removeTempFiles());

## [jest/padding-around-test-blocks](../docs/lint/rules/jest/padding-around-test-blocks.md)

- Missing padding before test block
  at: test("starts empty", () => {
- Missing padding before test block
  at: test.skip("adds an item", () => {

## [jest/prefer-called-with](../docs/lint/rules/jest/prefer-called-with.md)

- Suggest using `toBeCalledWith()` or `toHaveBeenCalledWith()`.
  at: expect(send).toHaveBeenCalled();

## [jest/prefer-comparison-matcher](../docs/lint/rules/jest/prefer-comparison-matcher.md)

- Suggest using the built-in comparison matchers
  at: expect(price < 100).toBe(true);
- Suggest using the built-in comparison matchers
  at: expect(price < 0).toBe(false);
- Suggest using the built-in comparison matchers
  at: expect(renewed.expiresAt > current.expiresAt).toBe(true);

## [jest/prefer-each](../docs/lint/rules/jest/prefer-each.md)

- Enforce using `each` rather than manual loops
  at: for (const [input, expected] of cases) {

## [jest/prefer-ending-with-an-expect](../docs/lint/rules/jest/prefer-ending-with-an-expect.md)

- Test must end with an assertion
  at: test("renames the user", async () => {
- Test must end with an assertion
  at: test("loads the user", () => {
- Test must end with an assertion
  at: test("has a valid user", () => {

## [jest/prefer-equality-matcher](../docs/lint/rules/jest/prefer-equality-matcher.md)

- Suggest using the built-in equality matchers.
  at: expect(session.userId === user.id).toBe(true);
- Suggest using the built-in equality matchers.
  at: expect(user.role !== "admin").toBe(true);

## [jest/prefer-expect-assertions](../docs/lint/rules/jest/prefer-expect-assertions.md)

- Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression.
  at: test("rejects a wrong password", async () => {
- This argument should be a number.
  at: expect.assertions("1");
- Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression.
  at: test("emits the saved user", () => {

## [jest/prefer-expect-resolves](../docs/lint/rules/jest/prefer-expect-resolves.md)

- Prefer `await expect(...).resolves` over `expect(await ...)` syntax.
  at: expect(await loadUser(1)).toEqual({ id: 1, name: "Ada" });

## [jest/prefer-hooks-in-order](../docs/lint/rules/jest/prefer-hooks-in-order.md)

- Test hooks are not in a consistent order.
  at: beforeEach(() => {

## [jest/prefer-hooks-on-top](../docs/lint/rules/jest/prefer-hooks-on-top.md)

- Suggest having hooks before any test cases.
  at: beforeEach(() => {

## [jest/prefer-importing-jest-globals](../docs/lint/rules/jest/prefer-importing-jest-globals.md)

- Import the following Jest functions from `@jest/globals`: describe, expect, test
  at: describe("cart", () => {
- Import the following Jest functions from `@jest/globals`: jest
  at: jest.useFakeTimers();
- Import the following Jest functions from `@jest/globals`: pending
  at: pending();

## [jest/prefer-jest-mocked](../docs/lint/rules/jest/prefer-jest-mocked.md)

- Prefer `jest.mocked()` over `fn as jest.Mock`.
  at: (fetchUser as jest.Mock).mockReturnValue({ name: "Ada" });
- Prefer `jest.mocked()` over `fn as jest.Mock`.
  at: const mockSaveUser = saveUser as jest.MockedFunction<typeof saveUser>;

## [jest/prefer-lowercase-title](../docs/lint/rules/jest/prefer-lowercase-title.md)

- Enforce lowercase test names
  at: test("Adds an item", () => {
- Enforce lowercase test names
  at: describe("Checkout", () => {
- Enforce lowercase test names
  at: test("adds an Item", () => {});

## [jest/prefer-mock-promise-shorthand](../docs/lint/rules/jest/prefer-mock-promise-shorthand.md)

- Prefer mock resolved/rejected shorthands for promises.
  at: const fetchUser = jest.fn().mockReturnValue(Promise.resolve({ name: "Ada" }));
- Prefer mock resolved/rejected shorthands for promises.
  at: const saveUser = jest.fn().mockImplementationOnce(() => Promise.reject(new Error("offline")));

## [jest/prefer-mock-return-shorthand](../docs/lint/rules/jest/prefer-mock-return-shorthand.md)

- Mock functions that return simple values should use `mockReturnValue/mockReturnValueOnce`.
  at: const getPort = jest.fn().mockImplementation(() => 3000);
- Mock functions that return simple values should use `mockReturnValue/mockReturnValueOnce`.
  at: const getUser = jest.fn().mockImplementationOnce(() => {
- Mock functions that return simple values should use `mockReturnValue/mockReturnValueOnce`.
  at: const getUser = jest.fn().mockImplementation(() => createUser());

## [jest/prefer-snapshot-hint](../docs/lint/rules/jest/prefer-snapshot-hint.md)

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

## [jest/prefer-spy-on](../docs/lint/rules/jest/prefer-spy-on.md)

- Suggest using `jest.spyOn()` or `vi.spyOn()`.
  at: Date.now = jest.fn(() => 1700000000000);
- Suggest using `jest.spyOn()` or `vi.spyOn()`.
  at: console.warn = jest.fn();

## [jest/prefer-strict-equal](../docs/lint/rules/jest/prefer-strict-equal.md)

- Suggest using `toStrictEqual()`.
  at: expect(createUser("Ada")).toEqual({ name: "Ada" });

## [jest/prefer-to-be](../docs/lint/rules/jest/prefer-to-be.md)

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

## [jest/prefer-to-contain](../docs/lint/rules/jest/prefer-to-contain.md)

- Suggest using `toContain()`.
  at: expect(tags.includes("draft")).toBe(true);
- Suggest using `toContain()`.
  at: expect(tags.includes("published")).toEqual(false);

## [jest/prefer-to-have-been-called](../docs/lint/rules/jest/prefer-to-have-been-called.md)

- Prefer `toHaveBeenCalled()` over `toHaveBeenCalledTimes(0)`
  at: expect(onError).toHaveBeenCalledTimes(0);
- Prefer `toHaveBeenCalled()` over `toHaveBeenCalledTimes(0)`
  at: expect(onDone).not.toHaveBeenCalledTimes(0);

## [jest/prefer-to-have-been-called-times](../docs/lint/rules/jest/prefer-to-have-been-called-times.md)

- Prefer `toHaveBeenCalledTimes()` over `toHaveLength()` when asserting mock call counts
  at: expect(save.mock.calls).toHaveLength(2);

## [jest/prefer-to-have-length](../docs/lint/rules/jest/prefer-to-have-length.md)

- Suggest using `toHaveLength()`.
  at: expect(users.length).toBe(2);
- Suggest using `toHaveLength()`.
  at: expect(users[0].roles.length).not.toEqual(0);

## [jest/prefer-todo](../docs/lint/rules/jest/prefer-todo.md)

- Suggest using `test.todo`.
  at: test("rejects an expired token", () => {});
- Suggest using `test.todo`.
  at: test("refreshes the token");
- Suggest using `test.todo`.
  at: test.skip("logs out", function () {});

## [jest/require-hook](../docs/lint/rules/jest/require-hook.md)

- Require setup and teardown code to be within a hook.
  at: let db = connect();
- Require setup and teardown code to be within a hook.
  at: db.seed(["ada", "grace"]);
- Require setup and teardown code to be within a hook.
  at: clearCache();
- Require setup and teardown code to be within a hook.
  at: expect.extend({ toBeUser });
- Require setup and teardown code to be within a hook.
  at: xtest("finds a user", () => {

## [jest/require-to-throw-message](../docs/lint/rules/jest/require-to-throw-message.md)

- Require a message for `toThrow`.
  at: expect(() => withdraw(-5)).toThrow();
- Require a message for `toThrowError`.
  at: expect(() => withdraw(-5)).toThrowError();
- Require a message for `toThrow`.
  at: await expect(transfer(-5)).rejects.toThrow();

## [jest/require-top-level-describe](../docs/lint/rules/jest/require-top-level-describe.md)

- Require test cases and hooks to be inside a `describe` block
  at: beforeEach(() => {
- Require test cases and hooks to be inside a `describe` block
  at: test("starts empty", () => {
- Require test cases and hooks to be inside a `describe` block
  at: describe("checkout", () => {

## [jest/valid-describe-callback](../docs/lint/rules/jest/valid-describe-callback.md)

- No async describe callback
  at: describe("cart", async () => {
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

## [jest/valid-expect](../docs/lint/rules/jest/valid-expect.md)

- Expect must have a corresponding matcher call.
  at: expect(total(100)); // no matcher
- Matchers must be called to assert.
  at: expect(total(100)).toBe; // the matcher is not called
- Expect requires at least 1 argument
  at: expect().toBe(108); // no value
- Expect takes at most 1 argument
  at: expect(total(100), "after tax").toBe(108); // more than one argument
- Expect has an unknown modifier.
  at: expect(total(100)).never.toBe(0); // `never` is not a modifier
- Async assertions must be awaited.
  at: expect(loadUser(1)).resolves.toEqual({ id: 1 });
- Async assertions must be awaited.
  at: return expect(loadUser(-1)).rejects.toThrow("not found");
- Async assertions must be awaited.
  at: expect(loadUser(1)).toResolveWith({ id: 1 });

## [jest/valid-expect-in-promise](../docs/lint/rules/jest/valid-expect-in-promise.md)

- Expect in a promise chain must be awaited or returned
  at: loadUser(1).then((user) => {
- Expect in a promise chain must be awaited or returned
  at: const check = loadUser(1).then((user) => {
- Expect in a promise chain is unreachable after a `return` statement
  at: loadUser(2).then((user) => {

## [jest/valid-title](../docs/lint/rules/jest/valid-title.md)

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
