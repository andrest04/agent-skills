# Lint messages: bun-test

Messages that bun lint reports for the examples on each rule page, with the line they point to.

## [bun:test/consistent-test-filename](../docs/lint/rules/bun-test/consistent-test-filename.md)

- The file user.spec.ts is a test file, but its name does not match the expected pattern.
  at: import { expect, test } from "bun:test";
- The file user.test.ts is a test file, but its name does not match the expected pattern.
  at: import { test } from "bun:test";
- The file user.ts is a test file, but its name does not match the expected pattern.
  at: import { test } from "bun:test";

## [bun:test/consistent-test-it](../docs/lint/rules/bun-test/consistent-test-it.md)

- Enforce `test` and `it` usage conventions
  at: it("adds", () => {
- Enforce `test` and `it` usage conventions
  at: test("goes below zero", () => {
- Enforce `test` and `it` usage conventions
  at: it.skip("adds", () => {
- Enforce `test` and `it` usage conventions
  at: it("goes below zero", () => {

## [bun:test/expect-expect](../docs/lint/rules/bun-test/expect-expect.md)

- Test has no assertions
  at: test("parses the port", () => {
- Test has no assertions
  at: test("creates a user", () => {
- Test has no assertions
  at: testWithDatabase("saves the user", (db) => {

## [bun:test/max-expects](../docs/lint/rules/bun-test/max-expects.md)

- Enforces a maximum number assertion calls in a test body.
  at: expect(user.createdAt).toBeInstanceOf(Date);
- Enforces a maximum number assertion calls in a test body.
  at: expect(url.path).toBe("/docs");
- Enforces a maximum number assertion calls in a test body.
  at: expect(user.active).toBe(true);

## [bun:test/max-nested-describe](../docs/lint/rules/bun-test/max-nested-describe.md)

- Enforces a maximum depth to nested describe calls.
  at: describe("with a coupon", () => {

## [bun:test/no-alias-methods](../docs/lint/rules/bun-test/no-alias-methods.md)

- Unexpected alias `toBeCalledWith`
  at: expect(save).toBeCalledWith("draft");

## [bun:test/no-commented-out-tests](../docs/lint/rules/bun-test/no-commented-out-tests.md)

- Some tests appear to be inside comments.
  at: // test("rounds down", () => {
- Some tests appear to be inside comments.
  at: /*

## [bun:test/no-conditional-expect](../docs/lint/rules/bun-test/no-conditional-expect.md)

- Unexpected conditional expect
  at: expect(error).toBeInstanceOf(SyntaxError);
- Unexpected conditional expect
  at: expect(error.code).toBe("ENOENT");
- Unexpected conditional expect
  at: expect(admin.name).toBe("Ada");
- Unexpected conditional expect
  at: expect(user.age).toBeGreaterThan(17);

## [bun:test/no-conditional-in-test](../docs/lint/rules/bun-test/no-conditional-in-test.md)

- Avoid having conditionals in tests.
  at: const expected = user.admin ? "Admin" : "Member";
- Avoid having conditionals in tests.
  at: if (process.platform === "win32") {

## [bun:test/no-conditional-tests](../docs/lint/rules/bun-test/no-conditional-tests.md)

- Avoid having conditionals in tests
  at: if (process.platform === "linux") {
- Avoid having conditionals in tests
  at: if (process.env.DATABASE_URL) {

## [bun:test/no-disabled-tests](../docs/lint/rules/bun-test/no-disabled-tests.md)

- Disabled test suite
  at: describe.skip("checkout", () => {
- Disabled test
  at: xtest("applies the coupon", () => {
- Test is missing function argument
  at: test("refunds the order");

## [bun:test/no-done-callback](../docs/lint/rules/bun-test/no-done-callback.md)

- Function parameter(s) use the `done` argument
  at: test("reads the config", done => {

## [bun:test/no-duplicate-hooks](../docs/lint/rules/bun-test/no-duplicate-hooks.md)

- Duplicate `beforeEach` in describe block.
  at: beforeEach(() => {

## [bun:test/no-export](../docs/lint/rules/bun-test/no-export.md)

- Do not export from a test file.
  at: export function makeCart() {

## [bun:test/no-focused-tests](../docs/lint/rules/bun-test/no-focused-tests.md)

- Unexpected focused test.
  at: test.only("adds", () => {

## [bun:test/no-hooks](../docs/lint/rules/bun-test/no-hooks.md)

- Do not use setup or teardown hooks.
  at: beforeEach(() => {
- Do not use setup or teardown hooks.
  at: beforeAll(() => {

## [bun:test/no-identical-title](../docs/lint/rules/bun-test/no-identical-title.md)

- Test title is used multiple times in the same describe block.
  at: test("reads a number", () => {
- Describe block title is used multiple times in the same describe block.
  at: describe("cart", () => {

## [bun:test/no-interpolation-in-snapshots](../docs/lint/rules/bun-test/no-interpolation-in-snapshots.md)

- Do not use string interpolation inside of snapshots
  at: expect(user).toMatchInlineSnapshot(`
- Do not use string interpolation inside of snapshots
  at: expect(() => load(path)).toThrowErrorMatchingInlineSnapshot(`"cannot read ${path}"`);

## [bun:test/no-large-snapshots](../docs/lint/rules/bun-test/no-large-snapshots.md)

- Snapshot is too long.
  at: expect(loadUser(1)).toMatchInlineSnapshot(`
- Snapshot is too long.
  at: expect(createUser("Ada")).toMatchInlineSnapshot({ id: expect.any(Number) }, `
- Snapshot is too long.
  at: expect(roles()).toMatchInlineSnapshot(`

## [bun:test/no-restricted-jest-methods](../docs/lint/rules/bun-test/no-restricted-jest-methods.md)

- Pass the dependency in instead of spying on it
  at: const send = jest.spyOn(mailer, "send");
- Use of `advanceTimersByTime` is not allowed
  at: jest.advanceTimersByTime(1000);
- Pass the dependency in instead of spying on it
  at: const send = vi.spyOn(mailer, "send");

## [bun:test/no-restricted-matchers](../docs/lint/rules/bun-test/no-restricted-matchers.md)

- Use of `toBeTruthy` is disallowed
  at: expect(user.active).toBeTruthy();
- Use of `resolves.toEqual` is disallowed
  at: await expect(loadUser(1)).resolves.toEqual({ id: 1 });
- Use of `resolves.not.toBeNull` is disallowed
  at: await expect(loadUser(2)).resolves.not.toBeNull();

## [bun:test/no-standalone-expect](../docs/lint/rules/bun-test/no-standalone-expect.md)

- `expect` must be inside of a test block.
  at: expect(cart.items).toHaveLength(0);
- `expect` must be inside of a test block.
  at: expect(cart.total).toBe(0);

## [bun:test/no-test-prefixes](../docs/lint/rules/bun-test/no-test-prefixes.md)

- Use `test.skip` instead.
  at: xtest("subtracts", () => {
- Use `describe.skip` instead.
  at: xdescribe("division", () => {});
- Use `it.skip.each` instead.
  at: xit.each([1, 2, 3])("%i is positive", n => {

## [bun:test/no-test-return-statement](../docs/lint/rules/bun-test/no-test-return-statement.md)

- Tests should not return a value
  at: return expect(total).toBe(3);
- Tests should not return a value
  at: return expect(sum([1, 2])).toBe(3);

## [bun:test/no-unneeded-async-expect-function](../docs/lint/rules/bun-test/no-unneeded-async-expect-function.md)

- Unnecessary async function wrapper
  at: await expect(async () => {
- Unnecessary async function wrapper
  at: await expect(async () => await saveUser({ name: "" })).rejects.toThrow();

## [bun:test/padding-around-after-all-blocks](../docs/lint/rules/bun-test/padding-around-after-all-blocks.md)

- Missing padding before afterAll block
  at: afterAll(() => db.close());
- Missing padding before afterAll block
  at: afterAll(() => server.stop());
- Missing padding before afterAll block
  at: afterAll(() => removeTempFiles());

## [bun:test/padding-around-test-blocks](../docs/lint/rules/bun-test/padding-around-test-blocks.md)

- Missing padding before test block
  at: test("starts empty", () => {
- Missing padding before test block
  at: test.skip("adds an item", () => {

## [bun:test/prefer-called-once](../docs/lint/rules/bun-test/prefer-called-once.md)

- The use of `toBeCalledTimes(1)` and `toHaveBeenCalledTimes(1)` is discouraged.
  at: expect(listener).toHaveBeenCalledTimes(1);

## [bun:test/prefer-called-times](../docs/lint/rules/bun-test/prefer-called-times.md)

- Use `toBeCalledTimes(1)` or `toHaveBeenCalledTimes(1)` instead of `toBeCalledOnce()` or `toHaveBeenCalledOnce()`
  at: expect(request).toHaveBeenCalledOnce();

## [bun:test/prefer-called-with](../docs/lint/rules/bun-test/prefer-called-with.md)

- Suggest using `toBeCalledWith()` or `toHaveBeenCalledWith()`.
  at: expect(send).toHaveBeenCalled();

## [bun:test/prefer-comparison-matcher](../docs/lint/rules/bun-test/prefer-comparison-matcher.md)

- Suggest using the built-in comparison matchers
  at: expect(price < 100).toBe(true);
- Suggest using the built-in comparison matchers
  at: expect(price < 0).toBe(false);
- Suggest using the built-in comparison matchers
  at: expect(renewed.expiresAt > current.expiresAt).toBe(true);

## [bun:test/prefer-describe-function-title](../docs/lint/rules/bun-test/prefer-describe-function-title.md)

- Title description can not have the same content as a imported function name.
  at: describe("slugify", () => {
- Title description can not have the same content as a imported function name.
  at: describe(slugify.name, () => {});

## [bun:test/prefer-each](../docs/lint/rules/bun-test/prefer-each.md)

- Enforce using `each` rather than manual loops
  at: for (const [input, expected] of cases) {

## [bun:test/prefer-ending-with-an-expect](../docs/lint/rules/bun-test/prefer-ending-with-an-expect.md)

- Test must end with an assertion
  at: test("renames the user", async () => {
- Test must end with an assertion
  at: test("loads the user", () => {
- Test must end with an assertion
  at: test("has a valid user", () => {
- Test must end with an assertion
  at: scenario("saves the user", async () => {
- Test must end with an assertion
  at: afterEach(() => {

## [bun:test/prefer-equality-matcher](../docs/lint/rules/bun-test/prefer-equality-matcher.md)

- Suggest using the built-in equality matchers.
  at: expect(session.userId === user.id).toBe(true);
- Suggest using the built-in equality matchers.
  at: expect(user.role !== "admin").toBe(true);

## [bun:test/prefer-expect-assertions](../docs/lint/rules/bun-test/prefer-expect-assertions.md)

- Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression.
  at: test("rejects a wrong password", async () => {
- This argument should be a number.
  at: expect.assertions("1");
- Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression.
  at: test("emits the saved user", () => {

## [bun:test/prefer-expect-resolves](../docs/lint/rules/bun-test/prefer-expect-resolves.md)

- Prefer `await expect(...).resolves` over `expect(await ...)` syntax.
  at: expect(await loadUser(1)).toEqual({ id: 1, name: "Ada" });

## [bun:test/prefer-expect-type-of](../docs/lint/rules/bun-test/prefer-expect-type-of.md)

- Type assertions should be done using `toBeTypeOf()`.
  at: expect(typeof user.name).toBe("string");
- Type assertions should be done using `toBeTypeOf()`.
  at: expect(typeof user.save).not.toEqual("undefined");

## [bun:test/prefer-hooks-in-order](../docs/lint/rules/bun-test/prefer-hooks-in-order.md)

- Test hooks are not in a consistent order.
  at: beforeEach(() => {

## [bun:test/prefer-hooks-on-top](../docs/lint/rules/bun-test/prefer-hooks-on-top.md)

- Suggest having hooks before any test cases.
  at: beforeEach(() => {

## [bun:test/prefer-lowercase-title](../docs/lint/rules/bun-test/prefer-lowercase-title.md)

- Enforce lowercase test names
  at: test("Adds an item", () => {
- Enforce lowercase test names
  at: describe("Checkout", () => {
- Enforce lowercase test names
  at: test("adds an Item", () => {});

## [bun:test/prefer-mock-promise-shorthand](../docs/lint/rules/bun-test/prefer-mock-promise-shorthand.md)

- Prefer mock resolved/rejected shorthands for promises.
  at: const fetchUser = mock().mockReturnValue(Promise.resolve({ name: "Ada" }));
- Prefer mock resolved/rejected shorthands for promises.
  at: const saveUser = mock().mockImplementationOnce(() => Promise.reject(new Error("offline")));

## [bun:test/prefer-mock-return-shorthand](../docs/lint/rules/bun-test/prefer-mock-return-shorthand.md)

- Mock functions that return simple values should use `mockReturnValue/mockReturnValueOnce`.
  at: const getPort = mock().mockImplementation(() => 3000);
- Mock functions that return simple values should use `mockReturnValue/mockReturnValueOnce`.
  at: const getUser = mock().mockImplementationOnce(() => {

## [bun:test/prefer-snapshot-hint](../docs/lint/rules/bun-test/prefer-snapshot-hint.md)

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

## [bun:test/prefer-spy-on](../docs/lint/rules/bun-test/prefer-spy-on.md)

- Suggest using `spyOn()`.
  at: Date.now = mock(() => 1700000000000);
- Suggest using `jest.spyOn()` or `vi.spyOn()`.
  at: console.warn = jest.fn();

## [bun:test/prefer-strict-boolean-matchers](../docs/lint/rules/bun-test/prefer-strict-boolean-matchers.md)

- Use `toBe(true)` instead of `toBeTruthy`.
  at: expect(isValid("correct horse")).toBeTruthy();
- Use `toBe(false)` instead of `toBeFalsy`.
  at: expect(isValid("")).toBeFalsy();
- Use `toBe(false)` instead of `not.toBeTruthy`.
  at: expect(isValid("")).not.toBeTruthy();

## [bun:test/prefer-strict-equal](../docs/lint/rules/bun-test/prefer-strict-equal.md)

- Suggest using `toStrictEqual()`.
  at: expect(createUser("Ada")).toEqual({ name: "Ada" });

## [bun:test/prefer-to-be](../docs/lint/rules/bun-test/prefer-to-be.md)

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

## [bun:test/prefer-to-be-falsy](../docs/lint/rules/bun-test/prefer-to-be-falsy.md)

- Use `toBeFalsy` instead.
  at: expect(cart.hasDiscount).toBe(false);
- Use `toBeFalsy` instead.
  at: expect(cart.isOpen).not.toEqual(false);

## [bun:test/prefer-to-be-truthy](../docs/lint/rules/bun-test/prefer-to-be-truthy.md)

- Use `toBeTruthy` instead.
  at: expect(user.canDelete).toBe(true);
- Use `toBeTruthy` instead.
  at: expect(user.isBanned).not.toEqual(true);

## [bun:test/prefer-to-contain](../docs/lint/rules/bun-test/prefer-to-contain.md)

- Suggest using `toContain()`.
  at: expect(tags.includes("draft")).toBe(true);
- Suggest using `toContain()`.
  at: expect(tags.includes("published")).toEqual(false);

## [bun:test/prefer-to-have-been-called](../docs/lint/rules/bun-test/prefer-to-have-been-called.md)

- Prefer `toHaveBeenCalled()` over `toHaveBeenCalledTimes(0)`
  at: expect(onError).toHaveBeenCalledTimes(0);
- Prefer `toHaveBeenCalled()` over `toHaveBeenCalledTimes(0)`
  at: expect(onDone).not.toHaveBeenCalledTimes(0);

## [bun:test/prefer-to-have-been-called-times](../docs/lint/rules/bun-test/prefer-to-have-been-called-times.md)

- Prefer `toHaveBeenCalledTimes()` over `toHaveLength()` when asserting mock call counts
  at: expect(save.mock.calls).toHaveLength(2);

## [bun:test/prefer-to-have-length](../docs/lint/rules/bun-test/prefer-to-have-length.md)

- Suggest using `toHaveLength()`.
  at: expect(users.length).toBe(2);
- Suggest using `toHaveLength()`.
  at: expect(users[0].roles.length).not.toEqual(0);

## [bun:test/prefer-todo](../docs/lint/rules/bun-test/prefer-todo.md)

- Suggest using `test.todo`.
  at: test("rejects an expired token", () => {});
- Suggest using `test.todo`.
  at: test("refreshes the token");
- Suggest using `test.todo`.
  at: test.skip("logs out", function () {});

## [bun:test/require-hook](../docs/lint/rules/bun-test/require-hook.md)

- Require setup and teardown code to be within a hook.
  at: let db = connect();
- Require setup and teardown code to be within a hook.
  at: db.seed(["ada", "grace"]);
- Require setup and teardown code to be within a hook.
  at: clearCache();

## [bun:test/require-mock-type-parameters](../docs/lint/rules/bun-test/require-mock-type-parameters.md)

- Missing type parameters on mock function call
  at: const findUser = jest.fn();
- Missing type parameters on mock function call
  at: const log = vi.fn((message: string) => {});

## [bun:test/require-test-timeout](../docs/lint/rules/bun-test/require-test-timeout.md)

- Test is missing a timeout.
  at: test("loads the report", async () => {
- Timeout must be a number.
  at: }, SLOW);
- Test options object is missing a `timeout` property.
  at: }, { retry: 2 });

## [bun:test/require-to-throw-message](../docs/lint/rules/bun-test/require-to-throw-message.md)

- Require a message for `toThrow`.
  at: expect(() => withdraw(-5)).toThrow();
- Require a message for `toThrowError`.
  at: expect(() => withdraw(-5)).toThrowError();
- Require a message for `toThrow`.
  at: await expect(transfer(-5)).rejects.toThrow();

## [bun:test/require-top-level-describe](../docs/lint/rules/bun-test/require-top-level-describe.md)

- Require test cases and hooks to be inside a `describe` block
  at: beforeEach(() => {
- Require test cases and hooks to be inside a `describe` block
  at: test("starts empty", () => {
- Require test cases and hooks to be inside a `describe` block
  at: describe("checkout", () => {

## [bun:test/valid-describe-callback](../docs/lint/rules/bun-test/valid-describe-callback.md)

- Describe requires name and callback arguments
  at: describe("cart"); // no callback
- Second argument must be a function
  at: describe("cart", "adds an item"); // not a function
- Unexpected argument(s) in describe callback
  at: describe("cart", (done) => {

## [bun:test/valid-expect](../docs/lint/rules/bun-test/valid-expect.md)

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

## [bun:test/valid-expect-in-promise](../docs/lint/rules/bun-test/valid-expect-in-promise.md)

- Expect in a promise chain must be awaited or returned
  at: loadUser(1).then((user) => {
- Expect in a promise chain must be awaited or returned
  at: const check = loadUser(1).then((user) => {
- Expect in a promise chain is unreachable after a `return` statement
  at: loadUser(2).then((user) => {

## [bun:test/valid-title](../docs/lint/rules/bun-test/valid-title.md)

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
- Title must be a string
  at: describe(Cart, () => {
- Should is not allowed in test title
  at: test("Should add an item", () => {});
- Do not end a title with a period
  at: test("adds an item.", () => {});
- it should match ^should
  at: it("adds an item", () => {});

## [bun:test/warn-todo](../docs/lint/rules/bun-test/warn-todo.md)

- The use of `.todo` is not recommended.
  at: test.todo("refunds the order");
- The use of `.todo` is not recommended.
  at: describe.todo("checkout");
