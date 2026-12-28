---
title: Factory Method
category: Creational
tags: design-patterns, gof, creational
source: https://refactoring.guru/design-patterns/factory-method
---

## Factory Method

**Intent**: Gives a superclass an interface for creating objects while letting subclasses decide which concrete type actually gets created.

**Problem → Solution**: Code tightly coupled to specific classes makes adding new product types require changes throughout the codebase → delegate instantiation to a factory method subclasses can override, so callers depend only on a common interface.

**Avoid when**: No class hierarchy exists yet and subclasses would be created only to vary the created type. It fits best when extending an existing hierarchy.

**Simpler alternative**: A plain creation function, or a map from type to constructor.

**Before**:

```ts
class Logistics {
  plan(cargo: Cargo) {
    const transport = new Truck();
    transport.deliver(cargo);
  }
}
```

**After**:

```ts
abstract class Logistics {
  protected abstract createTransport(): Transport;

  plan(cargo: Cargo) {
    this.createTransport().deliver(cargo);
  }
}

class SeaLogistics extends Logistics {
  protected createTransport(): Transport {
    return new Ship();
  }
}
```
