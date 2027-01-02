# Lint messages: bun

Messages that bun lint reports for the examples on each rule page, with the line they point to.

## [bun/axios-no-unbounded-requests](../docs/lint/rules/bun/axios-no-unbounded-requests.md)

- This axios request has no time limit. Set `timeout` or pass a `signal`.
  at: const user = await axios.get(`/users/${id}`);
- This axios request has no time limit. Set `timeout` or pass a `signal`.
  at: await axios.post("/users", user, { headers });
- `timeout: 0` means no time limit.
  at: const api = axios.create({ baseURL: "https://api.example.com", timeout: 0 });
- This axios request has no time limit. Set `timeout` or pass a `signal`.
  at: const users = await api.get("/users");

## [bun/consistent-directive-prefix](../docs/lint/rules/bun/consistent-directive-prefix.md)

- Use `eslint` instead of `oxlint`.
  at: // oxlint-disable-next-line no-console
- Use `oxlint` instead of `eslint`.
  at: /* eslint-disable no-console */
- Use `oxlint` instead of `eslint`.
  at: /* eslint-enable no-console */

## [bun/fast-check-no-unseeded-random](../docs/lint/rules/bun/fast-check-no-unseeded-random.md)

- `Math.random()` ignores the seed of the run, so a failure cannot be replayed or shrunk. Make the value a parameter of the property.
  at: const width = Math.floor(Math.random() * 80);
- `sample()` ignores the seed of the run, so a failure cannot be replayed or shrunk. Make the value a parameter of the property.
  at: const [width] = sample(integer({ min: 0, max: 80 }), 1);

## [bun/format](../docs/lint/rules/bun/format.md)

- Replace `name:'Ada'}` with `·name:·"Ada"·};`
  at: const user = {name:'Ada'}
- Replace `"Ada"·};` with `'Ada'·}`
  at: const user = { name: "Ada" };

## [bun/jsx-no-forbidden-nesting](../docs/lint/rules/bun/jsx-no-forbidden-nesting.md)

- `<button>` cannot be inside `<a>`.
  at: <button onClick={save}>Save</button>
- `<Button>` cannot be inside `<Link>`.
  at: <Button>Settings</Button>

## [bun/no-array-just-to-count](../docs/lint/rules/bun/no-array-just-to-count.md)

- `split()` builds an array only to read its length. Count the separators instead.
  at: const lineCount = source.split("\n").length;
- `split()` builds an array only to read its length. Count the separators instead.
  at: const commas = row.split(",").length - 1;

## [bun/no-cast-to-brand](../docs/lint/rules/bun/no-cast-to-brand.md)

- This cast creates a `UserId` from an unchecked value. Only `src/ids` should create one.
  at: return load(params.id as UserId);
- This cast creates a `UserId` from an unchecked value. Only `src/ids` should create one.
  at: const admins = ["u_1", "u_2"] as UserId[];
- `unsafeUserId` turns any value into a `UserId`, and this file is not allowed to import it.
  at: import { unsafeUserId } from "./ids";

## [bun/no-console-window-flash](../docs/lint/rules/bun/no-console-window-flash.md)

- On Windows, this process briefly opens a console window. Set `windowsHide: true`.
  at: execFile("git", ["status", "--short"], (error, stdout) => {
- On Windows, this process briefly opens a console window. Set `windowsHide: true`.
  at: const git = Bun.spawn(["git", "status", "--short"], { stdout: "pipe" });

## [bun/no-cwd-dependent-path](../docs/lint/rules/bun/no-cwd-dependent-path.md)

- `config.json` is relative to the working directory of the process. Resolve it from `import.meta.dirname`.
  at: const config = JSON.parse(readFileSync("config.json", "utf8"));
- `schemas/${name}.json` is relative to the working directory of the process. Resolve it from `import.meta.dirname`.
  at: const schema = Bun.file(`schemas/${name}.json`);
- `dist` is relative to the working directory of the process. Resolve it from `import.meta.dirname`.
  at: const output = path.resolve("dist", "index.js");
- `fixtures/user.json` is relative to the working directory of the process. Resolve it from `import.meta.dirname`.
  at: const user = loadFixture("fixtures/user.json");
- `fixtures/team.json` is relative to the working directory of the process. Resolve it from `import.meta.dirname`.
  at: const team = helpers.loadFixture("fixtures/team.json");

## [bun/no-eager-dynamic-import](../docs/lint/rules/bun/no-eager-dynamic-import.md)

- This `import()` runs as soon as the module is imported. Call it where it is needed, or use an `import` statement.
  at: const { marked } = await import("marked");
- This `import()` runs as soon as the module is imported. Call it where it is needed, or use an `import` statement.
  at: static parser = import("marked");
- This `import()` runs as soon as the module is imported. Call it where it is needed, or use an `import` statement.
  at: import("./plugins.js");

## [bun/no-eager-native-addon](../docs/lint/rules/bun/no-eager-native-addon.md)

- The native addon `./build/Release/resize.node` loads as soon as the module is imported. Load it inside the function that needs it.
  at: const native = require("./build/Release/resize.node");
- The native addon `./build/Release/resize.node` loads as soon as the module is imported. Load it inside the function that needs it.
  at: import native from "./build/Release/resize.node";

## [bun/no-env-at-module-scope](../docs/lint/rules/bun/no-env-at-module-scope.md)

- `process.env.API_URL` is read as soon as the module is imported. Read it inside the function that needs it.
  at: const apiUrl = process.env.API_URL;
- The environment is read as soon as the module is imported. Read it inside the function that needs it.
  at: const { API_URL, API_KEY } = Bun.env;
- The environment is read as soon as the module is imported. Read it inside the function that needs it.
  at: const settings = { ...import.meta.env };
- `env.PORT` is read as soon as the module is imported. Read it inside the function that needs it.
  at: const port = Number(env.PORT);
- `process.env.NODE_ENV` is read as soon as the module is imported. Read it inside the function that needs it.
  at: const isProduction = process.env.NODE_ENV === "production";

## [bun/no-literal-temp-dir](../docs/lint/rules/bun/no-literal-temp-dir.md)

- `/tmp` is not the temporary directory on every system. Use `os.tmpdir()`.
  at: writeFileSync("/tmp/report.json", JSON.stringify(report));
- `/var/tmp` is not the temporary directory on every system. Use `os.tmpdir()`.
  at: writeFileSync(`/var/tmp/${name}.log`, lines.join("\n"));
- `/private/tmp` is not the temporary directory on every system. Use `os.tmpdir()`.
  at: const socket = "/private/tmp/worker.sock";

## [bun/no-negative-repeat-count](../docs/lint/rules/bun/no-negative-repeat-count.md)

- `repeat()` throws a `RangeError` if this count is negative. Give it a lower bound.
  at: return label + " ".repeat(width - label.length);
- `repeat()` throws a `RangeError` if this count is negative. Give it a lower bound.
  at: const left = " ".repeat(Math.floor((width - title.length) / 2));
- `repeat()` throws a `RangeError` if this count is negative. Give it a lower bound.
  at: const bar = "#".repeat(Math.min(total - done, 40));

## [bun/no-redundant-catch-type](../docs/lint/rules/bun/no-redundant-catch-type.md)

- With `strict` or `useUnknownInCatchVariables`, a `catch` variable is already `unknown`. Remove the annotation.
  at: } catch (error: unknown) {

## [bun/no-restricted-text](../docs/lint/rules/bun/no-restricted-text.md)

- Use https.
  at: const api = "http://api.example.com";
- Use https.
  at: const avatar = `http://img.example.com/${user.id}.png`;
- Use the ellipsis character.
  at: const status = <p>Loading...</p>;
- `ACME Corp` matches the restricted pattern `acme corp`.
  at: const footer = "Copyright ACME Corp";

## [bun/no-side-effects-on-import](../docs/lint/rules/bun/no-side-effects-on-import.md)

- This runs as soon as the module is imported. Move it into an exported function.
  at: createServer().listen(3000);
- This changes an object as soon as the module is imported. Move it into an exported function.
  at: globalThis.appVersion = "1.4.0";
- This runs as soon as the module is imported. Move it into an exported function.
  at: module.exports = createApp();
- This runs as soon as the module is imported. Move it into an exported function.
  at: customElements.upgrade(document.body);

## [bun/no-unhandled-emitter-errors](../docs/lint/rules/bun/no-unhandled-emitter-errors.md)

- `spawn()` emits `error` when it fails, which crashes the process if nothing listens. Add an `error` listener.
  at: const child = spawn("git", ["status", "--short"]);
- `createReadStream()` emits `error` when it fails, which crashes the process if nothing listens. Add an `error` listener.
  at: createReadStream(file).pipe(response);
- `createWebSocketStream()` emits `error` when it fails, which crashes the process if nothing listens. Add an `error` listener.
  at: const stream = createWebSocketStream(socket);

## [bun/no-unportable-commands](../docs/lint/rules/bun/no-unportable-commands.md)

- On Windows, `npm` is the script `npm.cmd`, which cannot run without a shell.
  at: spawn("npm", ["install"]);
- `rm` does not exist on Windows.
  at: spawn("rm", ["-rf", "dist"]);
- `&&` is shell syntax, and the shell differs between systems.
  at: exec("bun run build && bun run deploy");
- `cat` does not exist on Windows.
  at: Bun.spawn(["cat", "notes.txt"]);
- `ps` options differ between systems, and `ps` does not exist on Windows.
  at: const listProcesses = "ps -ef";
- On Windows, `tsc` is the script `tsc.cmd`, which cannot run without a shell.
  at: spawnSync("tsc", ["--noEmit"]);
- `grep` does not exist on Windows.
  at: await run("grep", ["-r", "TODO", "src"]);

## [bun/no-useless-spread-fallback](../docs/lint/rules/bun/no-useless-spread-fallback.md)

- This empty object is not needed. Spreading `false`, `null` or `undefined` into an object does nothing.
  at: ...(apiKey ? { "x-api-key": apiKey } : {}),
- This empty object is not needed. Spreading `false`, `null` or `undefined` into an object does nothing.
  at: const link = <a href={url} {...(external ? { target: "_blank" } : {})}>{label}</a>;
- This empty object is not needed. Spreading `false`, `null` or `undefined` into an object does nothing.
  at: const query = { page, ...(showAll ? {} : { limit: 20 }) };

## [bun/prefer-builtin-sleep](../docs/lint/rules/bun/prefer-builtin-sleep.md)

- This promise only waits. Use `Bun.sleep(ms)` or `setTimeout(ms)` from `node:timers/promises`.
  at: await new Promise(resolve => setTimeout(resolve, 500));
- This promise only waits. Use `Bun.sleep(ms)` or `setTimeout(ms)` from `node:timers/promises`.
  at: return new Promise(resolve => {

## [bun/prefer-local-module](../docs/lint/rules/bun/prefer-local-module.md)

- Import from `@/http` instead of `axios`.
  at: import axios from "axios";

## [bun/prefer-timeout-signal](../docs/lint/rules/bun/prefer-timeout-signal.md)

- Only a timer aborts this controller. Use `AbortSignal.timeout(ms)` instead.
  at: const controller = new AbortController();
- Only a timer aborts this controller. Use `AbortSignal.timeout(ms)` instead.
  at: const controller = createController();

## [bun/prefer-url-for-sibling-files](../docs/lint/rules/bun/prefer-url-for-sibling-files.md)

- Bundlers cannot follow this path. Use `new URL("./file", import.meta.url)`.
  at: const schema = await Bun.file(join(import.meta.dirname, "schema.sql")).text();
- Bundlers cannot follow this path. Use `new URL("./file", import.meta.url)`.
  at: const logo = readFileSync(`${import.meta.dirname}/assets/logo.svg`);
- Bundlers cannot follow this path. Use `new URL("./file", import.meta.url)`.
  at: const icon = readFileSync(import.meta.dirname + "/assets/icon.svg");
- Bundlers cannot follow this path. Use `new URL("./file", import.meta.url)`.
  at: export const template = resolve(folder, "templates", "email.html");

## [bun/react-no-latest-value-ref](../docs/lint/rules/bun/react-no-latest-value-ref.md)

- `onMessageRef.current` is set during render. React may render more than once, or throw the result away.
  at: onMessageRef.current = onMessage;
- This effect only copies a value into `onMessageRef.current`. Use `useEffectEvent()` to read the latest values without a ref.
  at: onMessageRef.current = onMessage;

## [bun/react-no-local-render-helpers](../docs/lint/rules/bun/react-no-local-render-helpers.md)

- `renderUser` is created again on every render, and React does not see it as a component. Move it out and make it a component.
  at: const renderUser = user => <li key={user.id}>{user.name}</li>;
- `renderHeader` is created again on every render, and React does not see it as a component. Move it out and make it a component.
  at: function renderHeader() {
- `drawPoint` is created again on every render, and React does not see it as a component. Move it out and make it a component.
  at: const drawPoint = point => <circle key={point.id} cx={point.x} cy={point.y} r="2" />;

## [bun/react-no-namespace-hooks](../docs/lint/rules/bun/react-no-namespace-hooks.md)

- Import `useState` by name from `react`.
  at: const [count, setCount] = React.useState(0);
- Import `useEffect` by name from `react`.
  at: React.useEffect(() => {

## [bun/react-prefer-updater-function](../docs/lint/rules/bun/react-prefer-updater-function.md)

- `items` may be out of date when `setItems` is called. Pass a function: `setItems(previous => ..)`.
  at: setItems([...items, item]);
- `form` may be out of date when `setForm` is called. Pass a function: `setForm(previous => ..)`.
  at: return <input value={form.name} onChange={event => setForm({ ...form, name: event.target.value })} />;
- `rows` may be out of date when `setRows` is called. Pass a function: `setRows(previous => ..)`.
  at: return <button onClick={() => setRows([...rows, { id: rows.length }])}>Add</button>;

## [bun/zod-prefer-lazy-schema](../docs/lint/rules/bun/zod-prefer-lazy-schema.md)

- This schema is built as soon as the module is imported. Build it when it is first used.
  at: export const User = z.object({
- This schema is built as soon as the module is imported. Build it when it is first used.
  at: export const Email = v.pipe(v.string(), v.email());
- This schema is built as soon as the module is imported. Build it when it is first used.
  at: export const Admin = User.extend({ level: 1 });
- This schema is built as soon as the module is imported. Build it when it is first used.
  at: export const User = createUserSchema();
