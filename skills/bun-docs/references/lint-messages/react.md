# Lint messages: react

Messages that bun lint reports for the examples on each rule page, with the line they point to.

## [react/boolean-prop-naming](../docs/lint/rules/react/boolean-prop-naming.md)

- Prop name `open` doesn’t match rule `^(is|has)[A-Z]([A-Za-z0-9]?)+`
  at: type Props = { open: boolean; title: string };
- Prop name `open` doesn’t match rule `^(is|has)[A-Z]([A-Za-z0-9]?)+`
  at: Dialog.propTypes = { open: PropTypes.bool };
- Prop name `modal` doesn’t match rule `^(is|has)[A-Z]([A-Za-z0-9]?)+`
  at: Dialog.propTypes = { modal: mutuallyExclusiveTrueProps };
- Prop name `open` doesn’t match rule `^(is|has)[A-Z]([A-Za-z0-9]?)+`
  at: settings: PropTypes.shape({ open: PropTypes.bool }),

## [react/button-has-type](../docs/lint/rules/react/button-has-type.md)

- Missing an explicit type attribute for button
  at: <button onClick={openMenu}>Options</button>
- `close` is an invalid value for button type attribute
  at: const close = <button type="close">Close</button>;
- The button type attribute must be specified by a static string or a trivial ternary expression
  at: const save = <button type={kind}>Save</button>;
- Missing an explicit type attribute for button
  at: React.createElement("button", { onClick: openMenu }, "Options");
- `reset` is an invalid value for button type attribute
  at: <button type="reset">Clear</button>;

## [react-hooks/capitalized-calls](../docs/lint/rules/react/capitalized-calls.md)

- Error: Capitalized functions are reserved for components, which must be invoked with JSX. If this is a component, render it with JSX. Otherwise, ensure that it has no hook calls and rename it to begin with a lowercase letter. Alternatively, if you know for a fact that this function is not a component, you can allowlist it via the compiler config Avatar may be a component.
  at: return <section>{Avatar({ user })}</section>;
- Error: Capitalized functions are reserved for components, which must be invoked with JSX. If this is a component, render it with JSX. Otherwise, ensure that it has no hook calls and rename it to begin with a lowercase letter. Alternatively, if you know for a fact that this function is not a component, you can allowlist it via the compiler config Avatar may be a component.
  at: return <section>{ui.Avatar({ user })}</section>;

## [react/checked-requires-onchange-or-readonly](../docs/lint/rules/react/checked-requires-onchange-or-readonly.md)

- `checked` should be used with either `onChange` or `readOnly`.
  at: <input type="checkbox" checked={isSubscribed} />;
- Use either `checked` or `defaultChecked`, but not both.
  at: <input type="checkbox" checked={isSubscribed} defaultChecked onChange={toggle} />;

## [react/default-props-match-prop-types](../docs/lint/rules/react/default-props-match-prop-types.md)

- defaultProp `name` defined for isRequired propType.
  at: name: "friend", // required, so never used
- defaultProp `greting` has no corresponding propTypes declaration.
  at: greting: "Hello", // no such prop
- defaultProp `name` defined for isRequired propType.
  at: Greeting.defaultProps = { name: "friend" };

## [react/destructuring-assignment](../docs/lint/rules/react/destructuring-assignment.md)

- Must use destructuring props assignment
  at: return <span className={props.color}>{props.label}</span>;
- Must use destructuring state assignment
  at: return <output>{this.state.count}</output>;
- Must never use destructuring props assignment in SFC argument
  at: function Badge({ color, label }) {
- Must destructure props in the function signature.
  at: const { color, label } = props;

## [react/display-name](../docs/lint/rules/react/display-name.md)

- Component definition is missing display name
  at: export default () => <nav>Menu</nav>;
- Component definition is missing display name
  at: export const TextField = forwardRef((props, ref) => <input ref={ref} {...props} />);
- Component definition is missing display name
  at: export default function Menu() {
- Context definition is missing display name
  at: const ThemeContext = createContext("light");

## [react-hooks/error-boundaries](../docs/lint/rules/react/error-boundaries.md)

- Error: Avoid constructing JSX within try/catch React does not immediately render components when JSX is rendered, so any errors from this component will not be caught by the try/catch. To catch errors in rendering a given component, wrap that component in an error boundary. (react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary).
  at: return <Chart data={data} />;

## [react-hooks/exhaustive-deps](../docs/lint/rules/react/exhaustive-deps.md)

- React Hook useEffect has a missing dependency: `userId`. Either include it or remove the dependency array.
  at: }, []); // keeps showing the first user when userId changes
- Effect callbacks are synchronous to prevent race conditions. Put the async function inside:useEffect(() => { async function fetchData() { // You can await here const response = await MyAPI.getData(someId); // ... } fetchData(); }, [someId]); // Or [] if effect doesn't need props or state Learn more about data fetching with Hooks: react.dev/link/hooks-data-fetching
  at: useEffect(async () => {
- React Hook useDebouncedEffect has a missing dependency: `query`. Either include it or remove the dependency array.
  at: }, []);
- React Hook useEffect always requires dependencies. Please add a dependency array or an explicit `undefined`
  at: useEffect(() => {

## [react-hooks/exhaustive-effect-dependencies](../docs/lint/rules/react/exhaustive-effect-dependencies.md)

- Error: Found missing effect dependencies Missing dependencies can cause an effect to fire less often than it should.
  at: connect(roomId);
- Error: Found extra effect dependencies Extra dependencies can cause an effect to fire more often than it should, resulting in performance problems such as excessive renders and side effects.
  at: }, [roomId, theme]); // reconnects when the theme changes

## [react/forbid-component-props](../docs/lint/rules/react/forbid-component-props.md)

- Prop `className` is forbidden on Components
  at: <Button className="wide" style={{ color: "red" }}>
- Prop `style` is forbidden on Components
  at: <Button className="wide" style={{ color: "red" }}>
- Prop `className` is forbidden on Components
  at: <Button className="wide" />;
- Prop `style` is forbidden on Components
  at: <IconButton style={{ margin: 4 }} />;
- Use the testId prop
  at: <Button data-testid="save" />;

## [react/forbid-dom-props](../docs/lint/rules/react/forbid-dom-props.md)

- Prop `id` is forbidden on DOM Nodes
  at: <div id="sidebar" />;
- Prop `style` is forbidden on DOM Nodes
  at: <span style={{ color: "red" }}>Error</span>;

## [react/forbid-elements](../docs/lint/rules/react/forbid-elements.md)

- <button> is forbidden
  at: <button onClick={save}>Save</button>;
- <button> is forbidden
  at: React.createElement("button", { onClick: save }, "Save");
- <legacy.Modal> is forbidden
  at: <legacy.Modal>
- <button> is forbidden, use our Button component
  at: <button>Close</button>

## [react/forbid-foreign-prop-types](../docs/lint/rules/react/forbid-foreign-prop-types.md)

- Using propTypes from another component is not safe because they may be removed in production builds
  at: ...Button.propTypes,
- Using propTypes from another component is not safe because they may be removed in production builds
  at: const { propTypes } = Button;
- Using propTypes from another component is not safe because they may be removed in production builds
  at: const names = Object.keys(Button.propTypes);

## [react/forbid-prop-types](../docs/lint/rules/react/forbid-prop-types.md)

- Prop type `array` is forbidden
  at: users: PropTypes.array.isRequired,
- Prop type `object` is forbidden
  at: tags: PropTypes.arrayOf(PropTypes.object),
- Prop type `any` is forbidden
  at: owner: PropTypes.shape({ name: PropTypes.any }),
- Prop type `any` is forbidden
  at: extra: PropTypes.any,
- Prop type `object` is forbidden
  at: theme: PropTypes.object,

## [react/forward-ref-uses-ref](../docs/lint/rules/react/forward-ref-uses-ref.md)

- forwardRef is used with this component but no ref parameter is set
  at: const TextInput = forwardRef(props => {

## [react/function-component-definition](../docs/lint/rules/react/function-component-definition.md)

- Function component is not a function declaration
  at: const Greeting = props => {
- Function component is not a function declaration
  at: const Footer = function (props) {
- Function component is not an arrow function
  at: function Greeting(props) {
- Function component is not an arrow function
  at: return function (props) {

## [react-hooks/globals](../docs/lint/rules/react/globals.md)

- Error: Cannot reassign variables declared outside of the component/hook Variable `renderCount` is declared outside of the component/hook. Reassigning this value during render is a form of side effect, which can cause unpredictable behavior depending on when the component happens to re-render. If this variable is used in rendering, use useState instead. Otherwise, consider updating it in an effect. (react.dev/reference/rules/components-and-hooks-must-be-pure#side-effects-must-run-outside-of-render).
  at: renderCount = renderCount + 1;
- Error: Cannot reassign variables declared outside of the component/hook Variable `total` is declared outside of the component/hook. Reassigning this value during render is a form of side effect, which can cause unpredictable behavior depending on when the component happens to re-render. If this variable is used in rendering, use useState instead. Otherwise, consider updating it in an effect. (react.dev/reference/rules/components-and-hooks-must-be-pure#side-effects-must-run-outside-of-render).
  at: total = total + item.price;

## [react/hook-use-state](../docs/lint/rules/react/hook-use-state.md)

- useState call is not destructured into value + setter pair
  at: const color = useState("red");
- useState call is not destructured into value + setter pair
  at: const [size, updateSize] = React.useState(1);
- useState call is not destructured into value + setter pair
  at: const [open] = useState(false);
- useState call is not destructured into value + setter pair (you can allow destructuring by enabling `allowDestructuredState` option)
  at: const [{ name, email }, setUser] = useState({ name: "", email: "" });

## [react-hooks/hooks](../docs/lint/rules/react/hooks.md)

- Error: Hooks must always be called in a consistent order, and may not be called conditionally. See the Rules of Hooks (react.dev/warnings/invalid-hook-call-warning)
  at: const [name, setName] = useState(user.name);
- Error: Hooks must be called at the top level in the body of a function component or custom hook, and may not be called within function expressions. See the Rules of Hooks (react.dev/warnings/invalid-hook-call-warning) Cannot call useState within a function expression.
  at: const [open] = useState(false);
- Error: Hooks may not be referenced as normal values, they must be called. See react.dev/reference/rules/react-calls-components-and-hooks#never-pass-around-hooks-as-regular-values
  at: const useValue = persist ? useStoredState : useState;
- Error: Hooks may not be referenced as normal values, they must be called. See react.dev/reference/rules/react-calls-components-and-hooks#never-pass-around-hooks-as-regular-valuesError: Hooks may not be referenced as normal values, they must be called. See react.dev/reference/rules/react-calls-components-and-hooks#never-pass-around-hooks-as-regular-values
  at: const useValue = persist ? useStoredState : useState;
- Error: Hooks may not be referenced as normal values, they must be called. See react.dev/reference/rules/react-calls-components-and-hooks#never-pass-around-hooks-as-regular-values
  at: const [value] = useValue("");

## [react/iframe-missing-sandbox](../docs/lint/rules/react/iframe-missing-sandbox.md)

- An iframe element is missing a sandbox attribute
  at: const map = <iframe src="https://maps.example.com" />;
- An iframe element defines a sandbox attribute with invalid value `allow-everything`
  at: const video = <iframe src="https://video.example.com" sandbox="allow-everything" />;
- An iframe element defines a sandbox attribute with both allow-scripts and allow-same-origin which is invalid
  at: const widget = <iframe src="/widget" sandbox="allow-scripts allow-same-origin" />;
- An iframe element is missing a sandbox attribute
  at: const map = React.createElement("iframe", { src: "https://maps.example.com" });

## [react-hooks/immutability](../docs/lint/rules/react/immutability.md)

- Error: This value cannot be modified Modifying component props or hook arguments is not allowed. Consider using a local variable instead.
  at: product.price = product.price / 2;
- Error: This value cannot be modified Modifying a value returned from `useState()`, which should not be modified directly. Use the setter function to update instead.
  at: user.name = name;
- Error: This value cannot be modified Modifying a value used previously in JSX is not allowed. Consider moving the modification before the JSX.
  at: style.color = "blue";
- Error: This value cannot be modified Modifying component props or hook arguments is not allowed. Consider using a local variable instead.
  at: delete options.icon;
- Error: This value cannot be modified Modifying a variable defined outside a component or hook is not allowed. Consider using an effect.
  at: last.title = options.title;
- Error: Cannot reassign variable after render completes Reassigning `count` after render has completed can cause inconsistent behavior on subsequent renders. Consider using state instead.
  at: count = count + 1;
- Error: Cannot modify local variables after render completes This argument is a function which may reassign or mutate `count` after render, which can cause inconsistent behavior on subsequent renders. Consider using state instead.
  at: return <button onClick={onClick}>{count}</button>;

## [react-hooks/incompatible-library](../docs/lint/rules/react/incompatible-library.md)

- Compilation Skipped: Use of incompatible library This API returns functions which cannot be memoized without leading to stale UI. To prevent this, by default React Compiler will skip memoizing this component/hook. However, you may see issues if values from this API are passed to other components/hooks that are memoized.
  at: const email = watch("email");
- Compilation Skipped: Use of incompatible library This API returns functions which cannot be memoized without leading to stale UI. To prevent this, by default React Compiler will skip memoizing this component/hook. However, you may see issues if values from this API are passed to other components/hooks that are memoized.
  at: const table = useReactTable({ columns, data });
- Compilation Skipped: Use of incompatible library This API returns functions which cannot be memoized without leading to stale UI. To prevent this, by default React Compiler will skip memoizing this component/hook. However, you may see issues if values from this API are passed to other components/hooks that are memoized.
  at: const virtualizer = useVirtualizer({ count: rows.length, estimateSize });

## [react-hooks/invariant](../docs/lint/rules/react/invariant.md)

- Invariant: Expected consistent kind for destructuring Other places were `Const` but `store total$37{reactive}` is reassigned.
  at: ({ rows, total } = props.load());

## [react/jsx-boolean-value](../docs/lint/rules/react/jsx-boolean-value.md)

- Value must be omitted for boolean attribute `checked`
  at: const field = <input type="checkbox" checked={true} />;
- Value must be set for boolean attribute `checked`
  at: const field = <input type="checkbox" checked />;
- Value must be set for boolean attribute `selected`
  at: const tab = <Tab selected closable={true} />;
- Value must be omitted for boolean attribute `closable`
  at: const tab = <Tab selected closable={true} />;
- Value must be omitted for `false` attribute: `closable`
  at: const tab = <Tab closable={false} />;

## [react/jsx-child-element-spacing](../docs/lint/rules/react/jsx-child-element-spacing.md)

- Ambiguous spacing before next element a
  at: <a href="/docs">docs</a>
- Ambiguous spacing after previous element strong
  at: <strong>Note:</strong>

## [react/jsx-closing-bracket-location](../docs/lint/rules/react/jsx-closing-bracket-location.md)

- The closing bracket must be aligned with the opening tag (expected column 3 on the next line)
  at: onClick={save} />
- The closing bracket must be placed after the last prop
  at: />
- The closing bracket must be placed after the opening tag
  at: />
- The closing bracket must be aligned with the opening tag (expected column 16)
  at: />;

## [react/jsx-closing-tag-location](../docs/lint/rules/react/jsx-closing-tag-location.md)

- Closing tag of a multiline JSX expression must be on its own line.
  at: Welcome back</Card>
- Expected closing tag to match indentation of opening.
  at: </Card>
- Expected closing tag to match indentation of opening.
  at: </Card>;

## [react/jsx-curly-brace-presence](../docs/lint/rules/react/jsx-curly-brace-presence.md)

- Curly braces are unnecessary here.
  at: const button = <Button label={"Save"} title={`Save`}>{"Save"}</Button>;
- Curly braces are unnecessary here.
  at: const panel = <Panel>{<Spinner />}</Panel>;
- Need to wrap this literal in a JSX expression.
  at: const button = <Button label="Save">Save</Button>;
- Need to wrap this literal in a JSX expression.
  at: const page = <Layout header=<Header /> />;
- Curly braces are unnecessary here.
  at: const page = <Layout header={<Header />} />;
- Need to wrap this literal in a JSX expression.
  at: const other = <Layout header=<Header /> />;

## [react/jsx-curly-newline](../docs/lint/rules/react/jsx-curly-newline.md)

- Unexpected newline before `}`.
  at: }
- Unexpected newline after `{`.
  at: {
- Expected newline after `{`.
  at: {isOpen && (
- Expected newline before `}`.
  at: )}

## [react/jsx-curly-spacing](../docs/lint/rules/react/jsx-curly-spacing.md)

- There should be no space after `{`
  at: const field = <Input value={ name } { ...rest } />;
- There should be no space before `}`
  at: const field = <Input value={ name } { ...rest } />;
- A space is required after `{`
  at: const field = <Input value={name} />;
- A space is required before `}`
  at: const field = <Input value={name} />;
- There should be no space after `{`
  at: const label = <Label>{ name }</Label>;
- There should be no space before `}`
  at: const label = <Label>{ name }</Label>;
- There should be no newline after `{`
  at: const field = <Input value={
- There should be no newline before `}`
  at: } />;

## [react/jsx-equals-spacing](../docs/lint/rules/react/jsx-equals-spacing.md)

- There should be no space before `=`There should be no space after `=`
  at: const field = <input name = "email" />;
- A space is required before `=`A space is required after `=`
  at: const field = <input name="email" />;

## [react/jsx-filename-extension](../docs/lint/rules/react/jsx-filename-extension.md)

- JSX not allowed in files with extension `.js`
  at: return <button>{label}</button>;
- Only files containing JSX may use the extension `.jsx`
  at: export function formatPrice(cents) {

## [react/jsx-first-prop-new-line](../docs/lint/rules/react/jsx-first-prop-new-line.md)

- Property should be placed on a new line
  at: <Input name="email"
- Property should be placed on a new line
  at: const box = <Box style={{
- Property should be placed on a new line
  at: const field = <Input name="email" value={email} />;
- Property should be placed on the same line as the component declaration
  at: name="email"

## [react/jsx-fragments](../docs/lint/rules/react/jsx-fragments.md)

- Prefer fragment shorthand over React.Fragment
  at: <React.Fragment>
- Prefer fragment shorthand over React.Fragment
  at: <Fragment>
- Prefer React.Fragment over fragment shorthand
  at: <>

## [react/jsx-handler-names](../docs/lint/rules/react/jsx-handler-names.md)

- Handler function for onChange prop key must be a camelCase name beginning with `handle` only
  at: return <Input onChange={this.updateName} blur={this.handleBlur} />;
- Prop key for handleBlur must begin with `on`
  at: return <Input onChange={this.updateName} blur={this.handleBlur} />;
- Handler function for onChange prop key must be a camelCase name beginning with `handle` only
  at: return <Input onChange={updateName} />;
- Handler function for onChange prop key must be a camelCase name beginning with `handle` only
  at: const field = <Input onChange={() => this.updateName()} />;
- Handler function for whenChange prop key must be a camelCase name beginning with `do` only
  at: const field = <Input whenChange={this.handleChange} />;

## [react/jsx-indent](../docs/lint/rules/react/jsx-indent.md)

- Expected indentation of 8 space characters but found 6.
  at: <Header />
- Expected indentation of 8 space characters but found 12.
  at: <p>Welcome</p>
- Expected indentation of 4 space characters but found 6.
  at: )}
- Expected indentation of 6 space characters but found 4.
  at: <Menu />

## [react/jsx-indent-props](../docs/lint/rules/react/jsx-indent-props.md)

- Expected indentation of 8 space characters but found 6.
  at: name="email"
- Expected indentation of 8 space characters but found 12.
  at: value={email}
- Expected indentation of 21 space characters but found 2.
  at: value={email}
- Expected indentation of 6 space characters but found 4.
  at: name="email"

## [react/jsx-key](../docs/lint/rules/react/jsx-key.md)

- Missing `key` prop for element in iterator
  at: {users.map(user => <li>{user.name}</li>)}
- Missing `key` prop for element in array
  at: const tabs = <nav>{[<Tab key="home" />, <Tab />]}</nav>;
- Missing `key` prop for element in iterator
  at: const stars = Array.from({ length: 5 }, () => <Star />);
- Missing `key` prop for element in array
  at: const icons = [<Home />, <User />];
- Missing `key` prop for element in iterator. Shorthand fragment syntax does not support providing keys. Use React.Fragment instead
  at: <>
- `key` prop must be placed before any `{...spread}, to avoid conflicting with React’s new JSX transform: https://reactjs.org/blog/2020/09/22/introducing-the-new-jsx-transform.html`
  at: const rows = users.map(user => <Row {...user} key={user.id} />);
- `key` prop must be unique
  at: const tabs = [<Tab key="home" />, <Tab key="home" />];

## [react/jsx-max-depth](../docs/lint/rules/react/jsx-max-depth.md)

- Expected the depth of nested jsx elements to be <= 2, but found 3.
  at: <li>First</li>
- Expected the depth of nested jsx elements to be <= 1, but found 2.
  at: <ItemList />

## [react/jsx-max-props-per-line](../docs/lint/rules/react/jsx-max-props-per-line.md)

- Prop `value` must be placed on a new line
  at: const field = <Input name="email" value={email} />;
- Prop `value` must be placed on a new line
  at: name="email" value={email}

## [react/jsx-newline](../docs/lint/rules/react/jsx-newline.md)

- JSX element should start in a new line
  at: <Content />
- JSX element should start in a new line
  at: {footer}
- JSX element should not start in a new line
  at: <Content />
- Multiline JSX elements should start in a new line
  at: <Content>

## [react/jsx-no-bind](../docs/lint/rules/react/jsx-no-bind.md)

- JSX props should not use arrow functions
  at: <Button onClick={() => onSave(doc)} />
- JSX props should not use .bind()
  at: <Button onClick={doc.print.bind(doc)} />
- JSX props should not use arrow functions
  at: <Button onClick={handleReset} />
- JSX props should not use arrow functions
  at: const button = <Button onClick={() => save(doc)}>Save</Button>;

## [react/jsx-no-comment-textnodes](../docs/lint/rules/react/jsx-no-comment-textnodes.md)

- Comments inside children section of tag should be placed inside braces
  at: <header>
- Comments inside children section of tag should be placed inside braces
  at: <h1>Welcome</h1>

## [react/jsx-no-constructed-context-values](../docs/lint/rules/react/jsx-no-constructed-context-values.md)

- The object passed as the value prop to the Context provider (at line 3) changes every render. To fix this consider wrapping it in a useMemo hook.
  at: <UserContext.Provider value={{ user, isAdmin: user.role === "admin" }}>
- The `logout` function expression (at line 4) passed as the value prop to the Context provider (at line 5) changes every render. To fix this consider wrapping it in a useCallback hook.
  at: const logout = () => signOut(user);

## [react/jsx-no-duplicate-props](../docs/lint/rules/react/jsx-no-duplicate-props.md)

- No duplicate props allowed
  at: const field = <Input name="email" type="text" name="username" />;
- No duplicate props allowed
  at: const button = <Button onClick={save} onclick={save} />;

## [react/jsx-no-leaked-render](../docs/lint/rules/react/jsx-no-leaked-render.md)

- Potential leaked value that might cause unintentionally rendered values or rendering crashes
  at: <Panel footer={note && <Note text={note} />}>
- Potential leaked value that might cause unintentionally rendered values or rendering crashes
  at: {items.length && <List items={items} />}
- Potential leaked value that might cause unintentionally rendered values or rendering crashes
  at: const cart = <div>{!!items.length && <List items={items} />}</div>;
- Potential leaked value that might cause unintentionally rendered values or rendering crashes
  at: const cart = <div>{items.length ? <List items={items} /> : null}</div>;

## [react/jsx-no-literals](../docs/lint/rules/react/jsx-no-literals.md)

- Missing JSX expression container around literal string: "Welcome back"
  at: return <p>Welcome back</p>;
- Invalid prop value: "title="Greeting""
  at: return <p title="Greeting">{"Welcome back"}</p>;
- Strings not allowed in JSX files: ""Welcome back""
  at: return <p title="Greeting">{"Welcome back"}</p>;
- Strings not allowed in attributes: ""Company logo""
  at: const logo = <img src={logoUrl} alt="Company logo" />;
- Missing JSX expression container around literal string: `back`
  at: Welcome <b>back</b>

## [react/jsx-no-script-url](../docs/lint/rules/react/jsx-no-script-url.md)

- A future version of React will block javascript: URLs as a security precaution. Use event handlers instead if you can. If you need to generate unsafe HTML, try using dangerouslySetInnerHTML instead.
  at: const close = <a href="javascript:closeDialog()">Close</a>;
- A future version of React will block javascript: URLs as a security precaution. Use event handlers instead if you can. If you need to generate unsafe HTML, try using dangerouslySetInnerHTML instead.
  at: const close = <Link to="javascript:closeDialog()">Close</Link>;

## [react/jsx-no-target-blank](../docs/lint/rules/react/jsx-no-target-blank.md)

- Using target="_blank" without rel="noreferrer" (which implies rel="noopener") is a security risk in older browsers: see mathiasbynens.github.io/rel-noopener/#recommendations
  at: const docs = <a href="https://example.com/docs" target="_blank">Docs</a>;
- Using target="_blank" without rel="noreferrer" (which implies rel="noopener") is a security risk in older browsers: see mathiasbynens.github.io/rel-noopener/#recommendations
  at: const profile = <a href={website} target="_blank">Website</a>;
- Using target="_blank" without rel="noreferrer" (which implies rel="noopener") is a security risk in older browsers: see mathiasbynens.github.io/rel-noopener/#recommendations
  at: const link = <a {...props}>Open</a>;
- Using target="_blank" without rel="noreferrer" (which implies rel="noopener") is a security risk in older browsers: see mathiasbynens.github.io/rel-noopener/#recommendations
  at: const search = <form action="https://example.com/search" target="_blank" />;

## [react/jsx-no-undef](../docs/lint/rules/react/jsx-no-undef.md)

- `Header` is not defined.
  at: return <Header title="Home" />;

## [react/jsx-no-useless-fragment](../docs/lint/rules/react/jsx-no-useless-fragment.md)

- Fragments should contain more than one child - otherwise, there’s no need for a Fragment at all.
  at: <>
- Passing a fragment to an HTML element is useless.
  at: <>
- Fragments should contain more than one child - otherwise, there’s no need for a Fragment at all.
  at: return <>{children}</>;

## [react/jsx-one-expression-per-line](../docs/lint/rules/react/jsx-one-expression-per-line.md)

- `Hello` must be placed on a new line
  at: const greeting = <p>Hello</p>;
- `b` must be placed on a new line
  at: Hello <b>{name}</b>
- `b` must be placed on a new line`{name}` must be placed on a new line
  at: Hello <b>{name}</b>
- `{message}` must be placed on a new line
  at: const greeting = <p>{message}</p>;

## [react/jsx-pascal-case](../docs/lint/rules/react/jsx-pascal-case.md)

- Imported JSX component User_Card must be in PascalCase
  at: <User_Card>
- Imported JSX component NAVBAR must be in PascalCase
  at: <NAVBAR />
- Imported JSX component _Button must be in PascalCase
  at: const button = <_Button />;
- Imported JSX component input must be in PascalCase
  at: const field = <Form.input />;

## [react/jsx-props-no-multi-spaces](../docs/lint/rules/react/jsx-props-no-multi-spaces.md)

- Expected only one space between “Button” and “type”
  at: const button = <Button  type="submit"   disabled />;
- Expected only one space between “type” and “disabled”
  at: const button = <Button  type="submit"   disabled />;
- Expected no line gap between “type” and “disabled”
  at: disabled

## [react/jsx-props-no-spread-multi](../docs/lint/rules/react/jsx-props-no-spread-multi.md)

- Spreading the same expression multiple times is forbidden
  at: return <Button {...props} type="submit" {...props} />;

## [react/jsx-props-no-spreading](../docs/lint/rules/react/jsx-props-no-spreading.md)

- Prop spreading is forbidden
  at: return <img {...props} />;
- Prop spreading is forbidden
  at: const field = <TextField {...inputProps} />;

## [react/jsx-sort-default-props](../docs/lint/rules/react/jsx-sort-default-props.md)

- Default prop types declarations should be sorted alphabetically
  at: label: "OK",
- Default prop types declarations should be sorted alphabetically
  at: Icon: null,

## [react/jsx-sort-props](../docs/lint/rules/react/jsx-sort-props.md)

- Props should be sorted alphabetically
  at: const button = <Button type="submit" disabled />;
- Callbacks must be listed after all other props
  at: const button = <Button onClick={save} type="submit" />;
- Props should be sorted alphabetically
  at: const icon = <Toolbar align="left" Icon={Star} />;

## [react/jsx-tag-spacing](../docs/lint/rules/react/jsx-tag-spacing.md)

- A space is required before closing bracket
  at: const small = <Avatar/>;
- A space is forbidden after opening bracket
  at: const medium = < Avatar />;
- Whitespace is forbidden between `/` and `>`; write `/>`
  at: const large = <Avatar / >;
- Whitespace is forbidden between `<` and `/`; write `</`
  at: const label = <p>Profile< /p>;
- A space is forbidden before closing bracket
  at: const label = <p >Profile</p >;
- A newline is required before closing bracket
  at: alt={name} />
- Whitespace is required before closing bracket
  at: const label = <p className="label" >Profile</p>;

## [react/jsx-wrap-multilines](../docs/lint/rules/react/jsx-wrap-multilines.md)

- Missing parentheses around multilines JSX
  at: return <section>
- Parentheses around JSX should be on separate lines
  at: const card = (<section>
- Missing parentheses around multilines JSX
  at: {open && <section>
- Expected no parentheses around multilines JSX
  at: <section>
- Expected no parentheses around multilines JSX
  at: const empty = (<section />);
- Missing parentheses around multilines JSX
  at: const card = open ? <section>

## [react-hooks/memo-dependencies](../docs/lint/rules/react/memo-dependencies.md)

- Error: Found missing memoization dependencies Missing dependencies can cause a value to update less often than it should, resulting in stale UI.
  at: const visible = useMemo(() => items.filter(item => item.name.includes(query)), [items]);
- Error: Found extra memoization dependencies Extra dependencies can cause a value to update more often than it should, resulting in performance problems such as excessive renders or effects firing too often.
  at: const onClick = useCallback(() => save(draft), [save, draft, theme]);

## [react/no-access-state-in-setstate](../docs/lint/rules/react/no-access-state-in-setstate.md)

- Use callback in setState when referencing the previous state.
  at: this.setState({ count: this.state.count + 1 });
- Use callback in setState when referencing the previous state.
  at: const count = this.state.count;

## [react/no-adjacent-inline-elements](../docs/lint/rules/react/no-adjacent-inline-elements.md)

- Child elements which render as inline HTML elements should be separated by a space or wrapped in block level elements.
  at: <div>
- Child elements which render as inline HTML elements should be separated by a space or wrapped in block level elements.
  at: const nav = React.createElement("div", undefined, [

## [react/no-array-index-key](../docs/lint/rules/react/no-array-index-key.md)

- Do not use Array index in keys
  at: const list = todos.map((todo, index) => <Todo key={index} {...todo} />);
- Do not use Array index in keys
  at: const rows = users.map((user, index) => <Row key={`user-${index}`} user={user} />);
- Do not use Array index in keys
  at: const cells = users.map((user, index) => React.cloneElement(cell, { key: String(index) }));

## [react/no-arrow-function-lifecycle](../docs/lint/rules/react/no-arrow-function-lifecycle.md)

- componentDidMount is a React lifecycle method, and should not be an arrow function or in a class field. Use an instance method instead.
  at: componentDidMount = () => {
- render is a React lifecycle method, and should not be an arrow function or in a class field. Use an instance method instead.
  at: render = () => <time>{this.state.now}</time>;

## [react/no-children-prop](../docs/lint/rules/react/no-children-prop.md)

- Do not pass children as props. Instead, nest children between the opening and closing tags.
  at: const card = <Card children={<Avatar user={user} />} />;
- Do not pass children as props. Instead, pass them as additional arguments to React.createElement.
  at: const title = React.createElement("h1", { children: "Settings" });
- Do not nest a function between the opening and closing tags. Instead, pass it as a prop.
  at: const size = <Measure>{width => <Chart width={width} />}</Measure>;

## [react/no-clone-element](../docs/lint/rules/react/no-clone-element.md)

- `React.cloneElement` should not be used.
  at: return Children.map(children, (child, i) => cloneElement(child, { isSelected: i === selected }));
- `React.cloneElement` should not be used.
  at: const disabled = React.cloneElement(<Button />, { disabled: true });

## [react/no-danger](../docs/lint/rules/react/no-danger.md)

- Dangerous property `dangerouslySetInnerHTML` found
  at: const comment = <div dangerouslySetInnerHTML={{ __html: post.body }} />;
- Dangerous property `dangerouslySetInnerHTML` found
  at: const preview = <Markdown dangerouslySetInnerHTML={{ __html: post.body }} />;
- Dangerous property `dangerouslySetInnerHTML` found
  at: const footer = <HtmlBlock dangerouslySetInnerHTML={{ __html: site.footer }} />;

## [react/no-danger-with-children](../docs/lint/rules/react/no-danger-with-children.md)

- Only set one of `children` or `props.dangerouslySetInnerHTML`
  at: const article = <div dangerouslySetInnerHTML={{ __html: post.body }}>Loading</div>;
- Only set one of `children` or `props.dangerouslySetInnerHTML`
  at: const summary = <div dangerouslySetInnerHTML={{ __html: post.summary }} children="Loading" />;
- Only set one of `children` or `props.dangerouslySetInnerHTML`
  at: const article = <div {...props}>Loading</div>;
- Only set one of `children` or `props.dangerouslySetInnerHTML`
  at: const summary = React.createElement("div", props, "Loading");

## [react/no-deprecated](../docs/lint/rules/react/no-deprecated.md)

- ReactDOM.render is deprecated since React 18.0.0, use createRoot instead, see reactjs.org/link/switch-to-createroot
  at: ReactDOM.render(<App />, document.getElementById("root"));
- ReactDOM.hydrate is deprecated since React 18.0.0, use hydrateRoot instead, see reactjs.org/link/switch-to-createroot
  at: import { hydrate } from "react-dom";
- ReactDOM.unmountComponentAtNode is deprecated since React 18.0.0, use root.unmount instead, see reactjs.org/link/switch-to-createroot
  at: const { unmountComponentAtNode } = require("react-dom");
- componentWillMount is deprecated since React 16.9.0, use UNSAFE_componentWillMount instead, see reactjs.org/docs/react-component.html#unsafe_componentwillmount. Use github.com/reactjs/react-codemod#rename-unsafe-lifecycles to automatically update your components.
  at: componentWillMount() {

## [react-hooks/no-deriving-state-in-effects](../docs/lint/rules/react/no-deriving-state-in-effects.md)

- Error: Values derived from props and state should be calculated during render, not in an effect. (react.dev/learn/you-might-not-need-an-effect#updating-state-based-on-props-or-state)
  at: setFullName(firstName + " " + lastName);

## [react/no-did-mount-set-state](../docs/lint/rules/react/no-did-mount-set-state.md)

- Do not use setState in componentDidMount
  at: this.setState({ name: this.props.name.toUpperCase() });
- Do not use setState in componentDidMount
  at: this.setState({ user });

## [react/no-did-update-set-state](../docs/lint/rules/react/no-did-update-set-state.md)

- Do not use setState in componentDidUpdate
  at: this.setState({ total: sum(this.props.items) });
- Do not use setState in componentDidUpdate
  at: this.setState({ discount });

## [react/no-direct-mutation-state](../docs/lint/rules/react/no-direct-mutation-state.md)

- Do not mutate state directly. Use setState().
  at: this.state.count++;
- Do not mutate state directly. Use setState().
  at: this.state.user.name = name;
- Do not mutate state directly. Use setState().
  at: this.state.count = props.store.count;

## [react/no-find-dom-node](../docs/lint/rules/react/no-find-dom-node.md)

- Do not use findDOMNode. It doesn’t work with function components and is deprecated in StrictMode. See reactjs.org/docs/react-dom.html#finddomnode
  at: findDOMNode(this).focus();

## [react/no-invalid-html-attribute](../docs/lint/rules/react/no-invalid-html-attribute.md)

- “noopenner” is never a valid “rel” attribute value.
  at: const docs = <a href="https://example.com" rel="noopenner">Docs</a>;
- “stylesheet” is not a valid “rel” attribute value for <a>.
  at: const home = <a href="/" rel="stylesheet">Home</a>;
- The ”rel“ attribute only has meaning on the tags: `<link>`, `<a>`, `<area>`, `<form>`
  at: const logo = <img src="/logo.png" rel="preload" />;
- An empty “rel” attribute is meaningless.
  at: const empty = <a href="/" rel="">Home</a>;
- ”rel“ attribute values should be space delimited.
  at: const spaced = <a href="https://example.com" rel="noopener  noreferrer">Docs</a>;
- “shortcut” must be directly followed by “icon”.
  at: const icon = <link rel="shortcut" href="/favicon.ico" />;

## [react/no-is-mounted](../docs/lint/rules/react/no-is-mounted.md)

- Do not use isMounted
  at: if (this.isMounted()) {

## [react/no-multi-comp](../docs/lint/rules/react/no-multi-comp.md)

- Declare only one React component per file
  at: function Profile({ user }) {

## [react/no-namespace](../docs/lint/rules/react/no-namespace.md)

- React component svg:circle must not be in a namespace, as React does not support them
  at: const dot = <svg:circle r="4" />;
- React component svg:line must not be in a namespace, as React does not support them
  at: const line = React.createElement("svg:line");

## [react/no-object-type-as-default-prop](../docs/lint/rules/react/no-object-type-as-default-prop.md)

- users has a/an array literal as default prop. This could lead to potential infinite render loop in React. Use a variable reference instead of array literal.
  at: function UserList({ users = [], onSelect = () => {} }) {
- onSelect has a/an arrow function as default prop. This could lead to potential infinite render loop in React. Use a variable reference instead of arrow function.
  at: function UserList({ users = [], onSelect = () => {} }) {

## [react/no-react-children](../docs/lint/rules/react/no-react-children.md)

- `React.Children` should not be used.
  at: {Children.map(children, child => (
- `React.Children` should not be used.
  at: return <p>{React.Children.count(children)} tabs</p>;

## [react/no-redundant-should-component-update](../docs/lint/rules/react/no-redundant-should-component-update.md)

- Price does not need shouldComponentUpdate when extending React.PureComponent.
  at: class Price extends React.PureComponent {

## [react/no-render-return-value](../docs/lint/rules/react/no-render-return-value.md)

- Do not depend on the return value from ReactDOM.render
  at: const app = ReactDOM.render(<App />, document.body);
- Do not depend on the return value from ReactDOM.render
  at: return ReactDOM.render(<App />, root);

## [react/no-set-state](../docs/lint/rules/react/no-set-state.md)

- Do not use setState
  at: this.setState({ count: this.state.count + 1 });

## [react/no-string-refs](../docs/lint/rules/react/no-string-refs.md)

- Using string literals in ref attributes is deprecated.
  at: return <input ref="input" />;
- Using string literals in ref attributes is deprecated.
  at: const row = index => <li ref={`row${index}`} />;

## [react/no-this-in-sfc](../docs/lint/rules/react/no-this-in-sfc.md)

- Stateless functional components should not use `this`
  at: return <h1>Hello, {this.props.name}</h1>;

## [react/no-typos](../docs/lint/rules/react/no-typos.md)

- Typo in static class property declaration
  at: static DefaultProps = { interval: 1000 };
- Lifecycle method should be static: getDerivedStateFromProps
  at: getDerivedStateFromProps(props) {
- Typo in component lifecycle method declaration: componentDidmount should be componentDidMount
  at: componentDidmount() {
- Typo in declared prop type: boolean
  at: running: PropTypes.boolean,
- Typo in prop type chain qualifier: isrequired
  at: interval: PropTypes.number.isrequired,

## [react/no-unescaped-entities](../docs/lint/rules/react/no-unescaped-entities.md)

- `"` can be escaped with `&quot;`, `&ldquo;`, `&#34;`, `&rdquo;`.
  at: const label = <label htmlFor="name">" Your name</label>;
- `'` can be escaped with `&apos;`, `&lsquo;`, `&#39;`, `&rsquo;`.
  at: const note = <p>Don't close this window.</p>;
- HTML entity, `"` , must be escaped.
  at: const note = <p>Don't press "Delete".</p>;

## [react/no-unknown-property](../docs/lint/rules/react/no-unknown-property.md)

- Unknown property `class` found, use `className` instead
  at: <label class="field" for="email">
- Unknown property `for` found, use `htmlFor` instead
  at: <label class="field" for="email">
- Unknown property `tabindex` found, use `tabIndex` instead
  at: Email <input id="email" tabindex="1" />
- Invalid property `checked` found on tag `div`, but it is only allowed on: input
  at: const box = <div checked tooltip="Saved" />;
- Unknown property `tooltip` found
  at: const box = <div checked tooltip="Saved" />;
- React does not recognize data-* props with uppercase characters on a DOM element. Found `data-testID`, use `data-testid` instead
  at: const button = <button data-testID="save">Save</button>;

## [react/no-unsafe](../docs/lint/rules/react/no-unsafe.md)

- UNSAFE_componentWillMount is unsafe for use in async rendering. Update the component to use componentDidMount instead. See reactjs.org/blog/2018/03/27/update-on-async-rendering.html.
  at: UNSAFE_componentWillMount() {
- componentWillMount is unsafe for use in async rendering. Update the component to use componentDidMount instead. See reactjs.org/blog/2018/03/27/update-on-async-rendering.html.
  at: componentWillMount() {

## [react/no-unstable-nested-components](../docs/lint/rules/react/no-unstable-nested-components.md)

- Do not define components during render. React will see a new component type on every render and destroy the entire subtree’s DOM nodes and state (reactjs.org/docs/reconciliation.html#elements-of-different-types). Instead, move this component definition out of the parent component “UserList” and pass data as props.
  at: function Row({ user }) {
- Do not define components during render. React will see a new component type on every render and destroy the entire subtree’s DOM nodes and state (reactjs.org/docs/reconciliation.html#elements-of-different-types). Instead, move this component definition out of the parent component “Page” and pass data as props. If you want to allow component creation in props, set allowAsProps option to true.
  at: return <Layout footer={() => <small>Terms of use</small>} />;

## [react/no-unused-class-component-methods](../docs/lint/rules/react/no-unused-class-component-methods.md)

- Unused method or property `timeout` of class `SearchBox`
  at: timeout = 300;
- Unused method or property `handleChange` of class `SearchBox`
  at: handleChange(event) {

## [react/no-unused-prop-types](../docs/lint/rules/react/no-unused-prop-types.md)

- `size` PropType is defined but prop is never used
  at: size: PropTypes.number,
- `size` PropType is defined but prop is never used
  at: size?: number;
- `user.email` PropType is defined but prop is never used
  at: email: PropTypes.string,

## [react/no-unused-state](../docs/lint/rules/react/no-unused-state.md)

- Unused state field: `lastClick`
  at: state = { count: 0, lastClick: null };
- Unused state field: `lastClick`
  at: this.setState({ lastClick: Date.now() });

## [react/no-will-update-set-state](../docs/lint/rules/react/no-will-update-set-state.md)

- Do not use setState in componentWillUpdate
  at: this.setState({ total: nextProps.amount * nextProps.quantity });
- Do not use setState in componentWillUpdate
  at: this.setState({ rates });

## [react/only-export-components](../docs/lint/rules/react/only-export-components.md)

- Fast refresh only works when a file only exports components. Use a new file to share constants or functions between components.
  at: export function formatPrice(cents) {
- Fast refresh can't handle anonymous components. Add a name to your export.
  at: export default () => <p>Loading</p>;
- This rule can't verify that `export *` only exports components.
  at: export * from "./buttons";
- Fast refresh only works when a file only exports components. Move your React context(s) to a separate file.
  at: export const ThemeContext = createContext("light");
- Fast refresh only works when a file only exports components. Move your component(s) to a separate file.
  at: const Row = ({ item }) => <li>{item.name}</li>;

## [react/prefer-es6-class](../docs/lint/rules/react/prefer-es6-class.md)

- Component should use es6 class instead of createClass
  at: const Greeting = createReactClass({
- Component should use createClass instead of es6 class
  at: class Greeting extends React.Component {

## [react/prefer-exact-props](../docs/lint/rules/react/prefer-exact-props.md)

- Component propTypes should be exact by using `exact`.
  at: Button.propTypes = {
- Component propTypes should be exact by using `exact`.
  at: static propTypes = {

## [react/prefer-function-component](../docs/lint/rules/react/prefer-function-component.md)

- Class component should be written as a function component.
  at: class Counter extends React.Component {
- Class component should be written as a function component.
  at: class ErrorBoundary extends React.Component {
- Class component should be written as a function component.
  at: class Columns {

## [react/prefer-read-only-props](../docs/lint/rules/react/prefer-read-only-props.md)

- Prop `name` should be read-only.
  at: name: string;
- Prop `age` should be read-only.
  at: age?: number;

## [react/prefer-stateless-function](../docs/lint/rules/react/prefer-stateless-function.md)

- Component should be written as a pure function
  at: class Greeting extends React.Component {
- Component should be written as a pure function
  at: class Avatar extends React.PureComponent {

## [react-hooks/preserve-manual-memoization](../docs/lint/rules/react/preserve-manual-memoization.md)

- Compilation Skipped: Existing memoization could not be preserved React Compiler has skipped optimizing this component because the existing manual memoization could not be preserved. This value was memoized in source but not in compilation output.
  at: const header = useMemo(() => columns.map(name => name.toUpperCase()), [columns]);

## [react/prop-types](../docs/lint/rules/react/prop-types.md)

- `name` is missing in props validation
  at: function Greeting({ name }) {
- `age` is missing in props validation
  at: return <p>{props.name} ({props.age})</p>;
- `age` is missing in props validation
  at: function Profile({ name, age }) {
- `user.name` is missing in props validation
  at: return <p>{user.name}</p>;

## [react-hooks/purity](../docs/lint/rules/react/purity.md)

- Error: Cannot call impure function during render `Date.now` is an impure function. Calling an impure function can produce unstable results that update unpredictably when the component happens to re-render. (react.dev/reference/rules/components-and-hooks-must-be-pure#components-and-hooks-must-be-idempotent).
  at: const now = Date.now();
- Error: Cannot call impure function during render `Math.random` is an impure function. Calling an impure function can produce unstable results that update unpredictably when the component happens to re-render. (react.dev/reference/rules/components-and-hooks-must-be-pure#components-and-hooks-must-be-idempotent).
  at: const id = Math.random();

## [react/react-in-jsx-scope](../docs/lint/rules/react/react-in-jsx-scope.md)

- `React` must be in scope when using JSX
  at: return <h1>Hello</h1>;

## [react-hooks/refs](../docs/lint/rules/react/refs.md)

- Error: Cannot access refs during render React refs are values that are not needed for rendering. Refs should only be accessed outside of render, such as in event handlers or effects. Accessing a ref value (the `current` property) during render can cause your component not to update as expected (react.dev/reference/react/useRef).
  at: renders.current = renders.current + 1;
- Error: Cannot access refs during render React refs are values that are not needed for rendering. Refs should only be accessed outside of render, such as in event handlers or effects. Accessing a ref value (the `current` property) during render can cause your component not to update as expected (react.dev/reference/react/useRef).
  at: return <p>Rendered {renders.current} times</p>;

## [react/require-default-props](../docs/lint/rules/react/require-default-props.md)

- propType `punctuation` is not required, but has no corresponding defaultProps declaration.
  at: punctuation: PropTypes.string,
- propType `punctuation` is not required, but has no corresponding default argument value.
  at: function Greeting({ name, punctuation }: Props) {
- propType `name` is required and should not have a defaultProps declaration.
  at: name: PropTypes.string.isRequired,

## [react/require-optimization](../docs/lint/rules/react/require-optimization.md)

- Component is not optimized. Please add a shouldComponentUpdate method.
  at: class Row extends React.Component {

## [react/require-render-return](../docs/lint/rules/react/require-render-return.md)

- Your render method should have a return statement
  at: render() {

## [react-hooks/rule-suppression](../docs/lint/rules/react/rule-suppression.md)

- React rule suppression prevents optimization
  at: // eslint-disable-next-line react-hooks/exhaustive-deps

## [react-hooks/rules-of-hooks](../docs/lint/rules/react/rules-of-hooks.md)

- React Hook `useState` is called conditionally. React Hooks must be called in the exact same order in every component render.
  at: const [editing, setEditing] = useState(false);
- React Hook `useState` is called conditionally. React Hooks must be called in the exact same order in every component render. Did you accidentally call a React Hook after an early return?
  at: const [editing, setEditing] = useState(false);
- React Hook `useId` cannot be called inside a callback. React Hooks must be called in a React function component or a custom React Hook function.
  at: const id = useId();
- React Hook `useContext` is called in function `loadTheme` that is neither a React function component nor a custom React Hook function. React component names must start with an uppercase letter. React Hook names must start with the word `use`.
  at: return useContext(ThemeContext);
- `onConnected` is a function created with React Hook `useEffectEvent`, and can only be called from Effects and Effect Events in the same component. It cannot be assigned to a variable or passed down.
  at: return <button onClick={onConnected}>Connect</button>;

## [react/self-closing-comp](../docs/lint/rules/react/self-closing-comp.md)

- Empty components are self-closing
  at: const avatar = <Avatar user={user}></Avatar>;
- Empty components are self-closing
  at: const spacer = <div className="spacer"></div>;
- Empty components are self-closing
  at: <UserList users={users}>

## [react-hooks/set-state-in-effect](../docs/lint/rules/react/set-state-in-effect.md)

- Error: Calling setState synchronously within an effect can trigger cascading renders Effects are intended to synchronize state between React and external systems such as manually updating the DOM, state management libraries, or other platform APIs. In general, the body of an effect should do one or both of the following: Update external systems with the latest state from React. Subscribe for updates from some external system, calling setState in a callback function when external state changes. Calling setState synchronously within an effect body causes cascading renders that can hurt performance, and is not recommended. (react.dev/learn/you-might-not-need-an-effect).
  at: setFullName(first + " " + last);
- Error: Calling setState synchronously within an effect can trigger cascading renders Effects are intended to synchronize state between React and external systems such as manually updating the DOM, state management libraries, or other platform APIs. In general, the body of an effect should do one or both of the following: Update external systems with the latest state from React. Subscribe for updates from some external system, calling setState in a callback function when external state changes. Calling setState synchronously within an effect body causes cascading renders that can hurt performance, and is not recommended. (react.dev/learn/you-might-not-need-an-effect).
  at: clear();

## [react-hooks/set-state-in-render](../docs/lint/rules/react/set-state-in-render.md)

- Error: Cannot call setState during render Calling setState during render may trigger an infinite loop. To reset state when other state/props change, store the previous value in state and update conditionally: react.dev/reference/react/useState#storing-information-from-previous-renders To derive data from other state/props, compute the derived data during render without using state.
  at: setCount(items.length);
- Error: Calling setState from useMemo may trigger an infinite loop Each time the memo callback is evaluated it will change state. This can cause a memoization dependency to change, running the memo function again and causing an infinite loop. Instead of setting state in useMemo(), prefer deriving the value during render. (react.dev/reference/react/useState).
  at: setCount(items.length);

## [react/sort-comp](../docs/lint/rules/react/sort-comp.md)

- render should be placed after handleClick
  at: render() {
- handleClick should be placed after fullName
  at: handleClick() {

## [react/sort-default-props](../docs/lint/rules/react/sort-default-props.md)

- Default prop types declarations should be sorted alphabetically
  at: label: "OK",
- Default prop types declarations should be sorted alphabetically
  at: Icon: null,

## [react/sort-prop-types](../docs/lint/rules/react/sort-prop-types.md)

- Prop types declarations should be sorted alphabetically
  at: label: PropTypes.string,
- Required prop types must be listed before all other prop types
  at: size: PropTypes.string.isRequired,
- Callback prop types must be listed after all other prop types
  at: onClick: PropTypes.func,
- Prop types declarations should be sorted alphabetically
  at: email: PropTypes.string,
- Prop types declarations should be sorted alphabetically
  at: label: string;

## [react/state-in-constructor](../docs/lint/rules/react/state-in-constructor.md)

- State initialization should be in a constructor
  at: state = { count: 0 };
- State initialization should be in a class property
  at: this.state = { count: 0 };

## [react-hooks/static-components](../docs/lint/rules/react/static-components.md)

- Error: Cannot create components during render Components created during render will reset their state each time they are created. Declare components outside of render.
  at: return <Field />;
- Error: Cannot create components during render Components created during render will reset their state each time they are created. Declare components outside of render.
  at: return <Panel />;

## [react/static-property-placement](../docs/lint/rules/react/static-property-placement.md)

- `defaultProps` should be declared as a static class property.
  at: static get defaultProps() {
- `propTypes` should be declared as a static class property.
  at: Button.propTypes = {
- `propTypes` should be declared outside the class body.
  at: static propTypes = {

## [react/style-prop-object](../docs/lint/rules/react/style-prop-object.md)

- Style prop value must be an object
  at: const title = <h1 style="color: red">Settings</h1>;
- Style prop value must be an object
  at: const body = <p style={css}>Saved</p>;
- Style prop value must be an object
  at: const footer = React.createElement("footer", { style: "padding: 4px" });
- Style prop value must be an object
  at: const price = <Price value={total} style="currency" />;

## [react-hooks/syntax](../docs/lint/rules/react/syntax.md)

- Error: Cannot reassign a `const` variable `total` is declared as const.
  at: total = items.length;
- Error: Expected `const` declaration not to be reassigned
  at: const total = 0;

## [react-hooks/todo](../docs/lint/rules/react/todo.md)

- Todo: (BuildHIR::lowerStatement) Handle TryStatement without a catch clause
  at: try {
- Todo: (BuildHIR::lowerExpression) Handle ??= operators in AssignmentExpression
  at: rows ??= [];
- Todo: (BuildHIR::lowerExpression) Handle UpdateExpression to variables captured within lambdas.
  at: clicks++;

## [react-hooks/unsupported-syntax](../docs/lint/rules/react/unsupported-syntax.md)

- Compilation Skipped: The `eval` function is not supported Eval is an anti-pattern in JavaScript, and the code executed cannot be evaluated by React Compiler.
  at: const result = eval(formula);
- Compilation Skipped: The `eval` function is not supported Eval is an anti-pattern in JavaScript, and the code executed cannot be evaluated by React Compiler.
  at: return <button onClick={() => onResult(eval(formula))}>Run</button>;

## [react-hooks/use-memo](../docs/lint/rules/react/use-memo.md)

- Error: useMemo() callbacks may not be async or generator functions useMemo() callbacks are called once and must synchronously return a value.
  at: const rows = useMemo(async () => {
- Error: useMemo() callbacks may not accept parameters useMemo() callbacks are called by React to cache calculations across re-renders. They should not take parameters. Instead, directly reference the props, state, or local variables needed for the computation.
  at: const sorted = useMemo(list => list.toSorted(), [rows]);
- Error: useMemo() callbacks may not reassign variables declared outside of the callback useMemo() callbacks must be pure functions and cannot reassign variables defined outside of the callback function.
  at: total = rows.length;

## [react/void-dom-elements-no-children](../docs/lint/rules/react/void-dom-elements-no-children.md)

- Void DOM element <input /> cannot receive children.
  at: const field = <input name="email">Email</input>;
- Void DOM element <img /> cannot receive children.
  at: const photo = <img src={url} children="A photo" />;
- Void DOM element <hr /> cannot receive children.
  at: const rule = <hr dangerouslySetInnerHTML={{ __html: "Section" }} />;
- Void DOM element <br /> cannot receive children.
  at: const lineBreak = React.createElement("br", {}, "Next line");

## [react-hooks/void-use-memo](../docs/lint/rules/react/void-use-memo.md)

- Error: useMemo() callbacks must return a value This useMemo() callback doesn't return a value. useMemo() is for computing and caching values, not for arbitrary side effects.
  at: const visible = useMemo(() => {
- Error: useMemo() result is unused This useMemo() value is unused. useMemo() is for computing and caching values, not for arbitrary side effects.
  at: useMemo(() => rows.filter(row => !row.hidden), [rows]);
