---
title: Singleton
category: Creational
tags: design-patterns, gof, creational
source: https://refactoring.guru/design-patterns/singleton
---

## Singleton

**Intent**: Restricts a class to exactly one instance while giving the whole codebase one global point to reach it.

**Problem → Solution**: A class must exist as a single, globally reachable instance → make the constructor private and expose a static accessor that creates the instance once and returns the cached one on every later call.

**Avoid when**: The goal is convenient global access rather than a real single-instance constraint, tests need to replace the instance, or the instance holds mutable state shared across requests or threads. Risk: it violates Single Responsibility and hides dependencies.

**Simpler alternative**: Create one instance at the composition root and inject it, or export it from a module.
