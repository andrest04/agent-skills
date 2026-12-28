---
title: Container / Presentational Pattern
category: Architecture
tags: architecture, container-presentational, component-design
source: not from refactoring.guru
---

## Container / Presentational Pattern

- Presentational (dumb) components: receive data and callbacks only via props, contain no state beyond UI-local state (e.g., an open/closed toggle), and render markup. Fully testable with plain prop fixtures.
- Container (smart) components: own state, side effects, data fetching, and business logic; render a presentational component and pass it data/callbacks.
- Violation signal: a component both calls an API/hook for data AND renders complex markup; split it.
- With hooks-based UI frameworks, the split can be a custom hook (container logic) plus a pure component (presentational) instead of two component files; the separation of concerns is what matters, not the file count.
- Avoid when: the component is small, used once, and its markup is trivial, or the container would only forward props without owning state or effects.
- Simpler alternative: keep one component and extract the data logic into a hook when it grows or needs reuse.

**Before**:

```tsx
function UserList() {
  const { data } = useQuery("/users");
  return <ul>{data?.map((user) => <li key={user.id}>{user.name}</li>)}</ul>;
}
```

**After**:

```tsx
function UserList({ users }: { users: User[] }) {
  return <ul>{users.map((user) => <li key={user.id}>{user.name}</li>)}</ul>;
}

function UserListContainer() {
  const { data = [] } = useQuery("/users");
  return <UserList users={data} />;
}
```
