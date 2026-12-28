---
title: Memento
category: Behavioral
tags: design-patterns, gof, behavioral
source: https://refactoring.guru/design-patterns/memento
---

## Memento

**Intent**: Saves and restores an object's previous state without exposing its implementation details.

**Problem → Solution**: Snapshotting an object's state for undo functionality is hard to do without breaking encapsulation → let the originator produce its own immutable memento, which other objects hold and pass around through a narrow interface only it can fully read.

**Avoid when**: State is already immutable, or snapshots are so large or frequent that storing them would consume too much memory. Risk: some runtimes cannot guarantee a memento's state stays untouched.

**Simpler alternative**: Keep immutable state values in a history array.
