---
title: Adapter
category: Structural
tags: design-patterns, gof, structural
source: https://refactoring.guru/design-patterns/adapter
---

## Adapter

**Intent**: Lets objects with incompatible interfaces collaborate by translating one into the other.

**Problem → Solution**: An application receives data in one format (e.g. XML) but must integrate a component that only accepts another (e.g. JSON) → wrap one side in an adapter object that converts its interface into a shape the other side understands.

**Avoid when**: You own the service class and can change its interface without breaking other callers.

**Simpler alternative**: A mapping function that converts the data at the call site's boundary.

**Before**:

```ts
async function checkout(cart: Cart) {
  await stripe.charges.create({ amount: cart.total * 100, currency: "usd" });
}
```

**After**:

```ts
interface PaymentGateway {
  charge(amountInCents: number): Promise<void>;
}

const stripeGateway: PaymentGateway = {
  async charge(amountInCents) {
    await stripe.charges.create({ amount: amountInCents, currency: "usd" });
  },
};

async function checkout(cart: Cart, gateway: PaymentGateway) {
  await gateway.charge(cart.totalInCents);
}
```
