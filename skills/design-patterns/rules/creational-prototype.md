---
title: Prototype
category: Creational
tags: design-patterns, gof, creational
source: https://refactoring.guru/design-patterns/prototype
---

## Prototype

**Intent**: Copies existing objects without coupling the copying code to their concrete classes.

**Problem → Solution**: Copying an object directly is problematic because some fields are private and inaccessible, and the copying code ends up depending on concrete types → let objects clone themselves through a common interface, so copies are made without knowing the concrete class.

**Avoid when**: Objects are plain data, their concrete class is known at the copy site, or the object graph has circular references. Risk: every participating class must implement its own clone method correctly.

**Simpler alternative**: The language's copy facility: object spread, `structuredClone`, or a copy constructor.
