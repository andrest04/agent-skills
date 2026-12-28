---
title: Template Method
category: Behavioral
tags: design-patterns, gof, behavioral
source: https://refactoring.guru/design-patterns/template-method
---

## Template Method

**Intent**: Defines an algorithm's skeleton in a superclass, letting subclasses override specific steps without changing the overall structure.

**Problem → Solution**: Multiple classes with similar processing algorithms duplicate everything except a few format-specific steps → break the algorithm into step methods, call them from one template method, and let subclasses override only the steps that vary.

**Avoid when**: Clients need more freedom than the fixed skeleton allows, variants must be swapped at runtime, or a subclass would have to disable a step (a Liskov Substitution violation). Risk: the more steps, the harder it is to maintain.

**Simpler alternative**: One function that receives the varying steps as function parameters.
