---
title: Mediator
category: Behavioral
tags: design-patterns, gof, behavioral
source: https://refactoring.guru/design-patterns/mediator
---

## Mediator

**Intent**: Reduces chaotic, direct dependencies between a set of objects.

**Problem → Solution**: Components (e.g. form elements) become tightly coupled to each other, making them hard to reuse independently → have components communicate indirectly through a mediator object instead of directly with each other.

**Avoid when**: Only two or three components interact, or their communication is one-directional. Risk: the mediator can evolve into a god object; split it by interaction when unrelated flows accumulate.

**Simpler alternative**: Lift the shared state to the parent component and pass callbacks down.
