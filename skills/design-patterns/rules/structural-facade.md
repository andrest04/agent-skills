---
title: Facade
category: Structural
tags: design-patterns, gof, structural
source: https://refactoring.guru/design-patterns/facade
---

## Facade

**Intent**: Provides a simplified interface to a complex library, framework, or subsystem.

**Problem → Solution**: Business logic becomes tightly coupled to a complex subsystem's implementation details, hurting comprehension and maintenance → introduce a facade class that exposes only the features clients actually need and hides the rest.

**Avoid when**: The subsystem is already small, there is a single call site, or clients need most of its advanced capabilities. Risk: it can become a god object coupled to the whole app; split it by use case.

**Simpler alternative**: One helper function covering the single workflow you need.
