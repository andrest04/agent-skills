---
title: Lookalike Patterns
category: Guide
tags: design-patterns, selection, comparison
---

## Lookalike Patterns

Use when two or more patterns seem to fit. Answer the question, then pick one.

### Strategy, State, Template Method

Question: who decides the variation, and when?

| Answer | Pattern |
|---|---|
| The caller or configuration picks it; variants do not know each other | Strategy |
| The object's own status picks it, and it changes through transitions | State |
| The subclass fixes it at compile time; only some steps vary | Template Method |

### Adapter, Facade, Proxy, Decorator

Question: what happens to the interface?

| Answer | Pattern |
|---|---|
| Converted into a different one that callers already expect | Adapter |
| Replaced by a new, simpler one over several classes | Facade |
| Unchanged; the wrapper controls access to the object | Proxy |
| Unchanged; the wrapper adds behavior and can be stacked | Decorator |

### Factory Method, Abstract Factory, Builder

Question: what makes creation hard?

| Answer | Pattern |
|---|---|
| One product whose concrete type varies by subclass | Factory Method |
| Several products that must match each other | Abstract Factory |
| One product with many steps or optional parts | Builder |

### Observer, Mediator

Question: which way does communication flow?

| Answer | Pattern |
|---|---|
| One-way, from a publisher to subscribers it does not know | Observer |
| Between many peers, coordinated by a central object | Mediator |

### Bridge, Strategy

Question: what is being separated?

| Answer | Pattern |
|---|---|
| Two hierarchies that grow independently | Bridge |
| One algorithm inside an otherwise stable class | Strategy |
