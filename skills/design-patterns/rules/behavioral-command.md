---
title: Command
category: Behavioral
tags: design-patterns, gof, behavioral
source: https://refactoring.guru/design-patterns/command
---

## Command

**Intent**: Turns a request into a standalone object that carries all information needed to execute it.

**Problem → Solution**: Multiple UI triggers needing different actions lead to excess subclasses and duplicated handler code → extract request details into command objects behind a common interface, decoupling senders (UI) from receivers (business logic).

**Avoid when**: Actions are only invoked immediately and never queued, logged, undone, or shared between triggers. Risk: undo/redo via state backups can consume significant memory.

**Simpler alternative**: Pass a callback or closure to the trigger.
