---
title: Abstract Factory
category: Creational
tags: design-patterns, gof, creational
source: https://refactoring.guru/design-patterns/abstract-factory
---

## Abstract Factory

**Intent**: Produces families of related objects without the caller ever naming their concrete classes.

**Problem → Solution**: Keeping a family of matching objects (e.g. furniture in one style) consistent gets hard without code changes each time a variant is added or updated → define an abstract interface per product type and implement one concrete factory per family that satisfies all of them.

**Avoid when**: There is only one product family, or the products do not have to match each other. Risk: every new product type changes the factory interface and all its implementations.

**Simpler alternative**: A plain object or module that groups the matching constructors for a family.
