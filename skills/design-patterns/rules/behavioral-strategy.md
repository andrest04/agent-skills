---
title: Strategy
category: Behavioral
tags: design-patterns, gof, behavioral
source: https://refactoring.guru/design-patterns/strategy
---

## Strategy

**Intent**: Defines a family of interchangeable algorithms, each in its own class, swappable at runtime.

**Problem → Solution**: Several algorithm variants embedded directly in one class (e.g. a navigator app with multiple routing algorithms) bloat it and make it hard to maintain → extract each algorithm into its own strategy class behind a common interface, letting the context delegate to and swap strategies at runtime.

**Avoid when**: There are only a couple of algorithms that rarely change; the added classes and interfaces cost more than they save, and callers must understand each strategy's differences to pick correctly.

**Simpler alternative**: Pass a function as a parameter, or look one up in a map keyed by variant.

**Before**:

```ts
function shippingCost(order: Order, carrier: string): number {
  if (carrier === "air") return order.weight * 9;
  if (carrier === "ground") return order.weight * 3;
  throw new Error(`Unknown carrier: ${carrier}`);
}
```

**After**:

```ts
interface ShippingStrategy {
  cost(order: Order): number;
}

const air: ShippingStrategy = { cost: (order) => order.weight * 9 };
const ground: ShippingStrategy = { cost: (order) => order.weight * 3 };

function shippingCost(order: Order, strategy: ShippingStrategy): number {
  return strategy.cost(order);
}
```
