# Lint messages: react-perf

Messages that bun lint reports for the examples on each rule page, with the line they point to.

## [react-perf/jsx-no-jsx-as-prop](../docs/lint/rules/react-perf/jsx-no-jsx-as-prop.md)

- JSX attribute values should not contain other JSX.
  at: return <Button icon={<SaveIcon />} />;
- JSX attribute values should not contain other JSX.
  at: return <Button icon={dirty ? <SaveIcon /> : null} />;
- JSX attribute values should not contain other JSX.
  at: const icon = <SaveIcon />;
- JSX attribute values should not contain other JSX.
  at: return <Card header={<Title />} />;

## [react-perf/jsx-no-new-array-as-prop](../docs/lint/rules/react-perf/jsx-no-new-array-as-prop.md)

- JSX attribute values should not contain Arrays created in the same scope.
  at: return <Select options={["light", "dark"]} />;
- JSX attribute values should not contain Arrays created in the same scope.
  at: return <List items={messages.filter((message) => !message.read)} />;
- JSX attribute values should not contain Arrays created in the same scope.
  at: return <List items={messages || []} />;
- JSX attribute values should not contain Arrays created in the same scope.
  at: function Inbox({ messages = [] }) {
- JSX attribute values should not contain Arrays created in the same scope.
  at: const columns = ["from", "subject"];
- JSX attribute values should not contain Arrays created in the same scope.
  at: return <Chart points={[1, 2, 3]} />;

## [react-perf/jsx-no-new-function-as-prop](../docs/lint/rules/react-perf/jsx-no-new-function-as-prop.md)

- JSX attribute values should not contain functions created in the same scope.
  at: return <Button onClick={() => save("draft")} />;
- JSX attribute values should not contain functions created in the same scope.
  at: return <Button onClick={this.save.bind(this)} />;
- JSX attribute values should not contain functions created in the same scope.
  at: return <Button onClick={onSave || (() => {})} />;
- JSX attribute values should not contain functions created in the same scope.
  at: const saveDraft = () => save("draft");
- JSX attribute values should not contain functions created in the same scope.
  at: function publish() {

## [react-perf/jsx-no-new-object-as-prop](../docs/lint/rules/react-perf/jsx-no-new-object-as-prop.md)

- JSX attribute values should not contain objects created in the same scope.
  at: return <Avatar user={user} style={{ width: 32 }} />;
- JSX attribute values should not contain objects created in the same scope.
  at: return <Avatar user={Object.assign({}, defaults, user)} />;
- JSX attribute values should not contain objects created in the same scope.
  at: return <Avatar user={user ?? {}} />;
- JSX attribute values should not contain objects created in the same scope.
  at: function Profile({ user = {} }) {
- JSX attribute values should not contain objects created in the same scope.
  at: const style = { width: 32 };
- JSX attribute values should not contain objects created in the same scope.
  at: <map-view center={{ lat: 52, lng: 13 }}>
- JSX attribute values should not contain objects created in the same scope.
  at: <Badge style={{ padding: 8 }} />
