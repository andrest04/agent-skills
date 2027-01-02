# Lint messages: promise

Messages that bun lint reports for the examples on each rule page, with the line they point to.

## [promise/always-return](../docs/lint/rules/promise/always-return.md)

- Each then() should return a value or throw
  at: .then(user => {
- Each then() should return a value or throw
  at: const rendered = fetchUser(id).then(user => {

## [promise/avoid-new](../docs/lint/rules/promise/avoid-new.md)

- Avoid creating new promises
  at: return new Promise((resolve, reject) => {

## [promise/catch-or-return](../docs/lint/rules/promise/catch-or-return.md)

- Expected `catch` or `return`.
  at: loadItems().then(render);
- Expected `catch` or `return`.
  at: loadItems().then(render).catch(showError).finally(hideSpinner);
- Expected `catch` or `return`.
  at: loadItems().then(render, showError);
- Expected `done` or `return`.
  at: loadItems().then(render).catch(showError);

## [promise/no-callback-in-promise](../docs/lint/rules/promise/no-callback-in-promise.md)

- Avoid calling back inside of a promise
  at: .then(user => callback(null, user))
- Avoid calling back inside of a promise
  at: .catch(callback);
- Avoid calling back inside of a promise
  at: fetchUser(id).then(user => finish(done, user));
- Avoid calling back inside of a promise
  at: fetchUser(id).then(user => setImmediate(callback, null, user));

## [promise/no-multiple-resolved](../docs/lint/rules/promise/no-multiple-resolved.md)

- Promise should not be resolved multiple times. Promise is potentially resolved on line 5.
  at: resolve(text); // also runs after reject(err)
- Promise should not be resolved multiple times. Promise is already resolved on line 3.
  at: reject(err);

## [promise/no-nesting](../docs/lint/rules/promise/no-nesting.md)

- Avoid nesting promises.
  at: return getOrders(user).then(orders => render(orders));

## [promise/no-new-statics](../docs/lint/rules/promise/no-new-statics.md)

- Do not use `new` on `Promise.all`
  at: return await new Promise.all([loadUser(), loadOrders()]);

## [promise/no-promise-in-callback](../docs/lint/rules/promise/no-promise-in-callback.md)

- Avoid using promises inside of callbacks.
  at: upload(text).then(notify);
- Avoid using promises inside of callbacks.
  at: report(error).then(close);

## [promise/no-return-in-finally](../docs/lint/rules/promise/no-return-in-finally.md)

- Don't return in a finally callback
  at: return "done";
- Don't return in a finally callback
  at: return connection.close();

## [promise/no-return-wrap](../docs/lint/rules/promise/no-return-wrap.md)

- Expected throw instead of Promise.reject
  at: return Promise.reject(new Error("inactive user"));
- Avoid wrapping return values in Promise.resolve
  at: return Promise.resolve(user.profile);
- Avoid wrapping return values in Promise.resolve
  at: fetchUser(id).then(user => Promise.resolve(user.profile));

## [promise/param-names](../docs/lint/rules/promise/param-names.md)

- Promise constructor parameters must be named to match `^_?resolve$`
  at: new Promise((reject, resolve) => {
- Promise constructor parameters must be named to match `^_?reject$`
  at: new Promise((reject, resolve) => {
- Promise constructor parameters must be named to match `^_?resolve$`
  at: new Promise(done => {

## [promise/prefer-await-to-callbacks](../docs/lint/rules/promise/prefer-await-to-callbacks.md)

- Prefer `async`/`await` to the callback pattern
  at: function readConfig(path, callback) {
- Prefer `async`/`await` to the callback pattern
  at: fs.readFile(path, "utf8", (err, text) => {
- Prefer `async`/`await` to the callback pattern
  at: if (err) return callback(err);
- Prefer `async`/`await` to the callback pattern
  at: callback(null, JSON.parse(text));

## [promise/prefer-await-to-then](../docs/lint/rules/promise/prefer-await-to-then.md)

- Prefer await to then()/catch()/finally()
  at: .then(user => render(user))
- Prefer await to then()/catch()/finally()
  at: .catch(err => showError(err));
- Prefer await to then()/catch()/finally()
  at: return readFile(path, "utf8").then(JSON.parse).catch(useDefaults);
- Prefer await to then()/catch()/finally()
  at: const user = await fetchUser(id).catch(() => null);

## [promise/prefer-catch](../docs/lint/rules/promise/prefer-catch.md)

- Prefer `catch` to `then(a, b)` or `then(null, b)`
  at: loadItems().then(render, showError); // an error in render is not handled
- Prefer `catch` to `then(a, b)` or `then(null, b)`
  at: loadItems().then(null, showError);

## [promise/spec-only](../docs/lint/rules/promise/spec-only.md)

- Avoid using non-standard `Promise.map` method.
  at: const pages = await Promise.map(urls, url => fetch(url));
- Avoid using non-standard `Promise.prototype` method.
  at: const then = Promise.prototype.then;
- Avoid using non-standard `Promise.props` method.
  at: const user = await Promise.props({ profile: loadProfile(), orders: loadOrders() });

## [promise/valid-params](../docs/lint/rules/promise/valid-params.md)

- `Promise.all()` requires 1 argument, but received 2.
  at: const results = Promise.all(loadUser(), loadOrders());
- `Promise.catch()` requires 1 argument, but received 0.`Promise.then()` requires 1 or 2 arguments, but received 0.
  at: save(draft).then().catch();
- `Promise.catch()` requires 1 argument, but received 0.
  at: save(draft).then().catch();
