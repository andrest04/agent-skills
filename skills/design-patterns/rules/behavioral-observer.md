---
title: Observer
category: Behavioral
tags: design-patterns, gof, behavioral
source: https://refactoring.guru/design-patterns/observer
---

## Observer

**Intent**: Defines a subscription mechanism to notify multiple objects about events happening to the object they observe.

**Problem → Solution**: Interested parties either waste effort polling for a change or the source wastes resources notifying everyone regardless of interest → add a subscribe/unsubscribe mechanism to the publisher so subscribers get notified automatically through a standard interface.

**Avoid when**: Notification order matters (subscribers fire in unspecified order), or the set of observers is fixed and known in advance rather than dynamic.

**Simpler alternative**: Call the known dependents directly, or accept a single callback.

**Before**:

```ts
// Every plugin that reacts to orders forces an edit here.
function placeOrder(order: Order, config: Config) {
  save(order);
  if (config.emailPlugin) sendEmail(order);
  if (config.stockPlugin) updateStock(order);
  if (config.loyaltyPlugin) addPoints(order);
}
```

**After**:

```ts
type Listener = (order: Order) => void;
const listeners = new Set<Listener>();

// Each plugin subscribes itself when enabled.
function onOrderPlaced(listener: Listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function placeOrder(order: Order) {
  save(order);
  listeners.forEach((notify) => notify(order));
}
```
