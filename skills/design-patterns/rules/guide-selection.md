---
title: Pattern Selection
category: Guide
tags: design-patterns, selection
---

## Pattern Selection

Match the observed symptom to one rule file. If no row matches, propose no pattern.

### Creational

| Symptom | Rule |
|---|---|
| A base class must let subclasses decide which type to create | `creational-factory-method` |
| Several product types must always come from the same family | `creational-abstract-factory` |
| Construction needs many optional or ordered steps | `creational-builder` |
| Objects must be copied without knowing their concrete class | `creational-prototype` |
| A second instance would be a bug, not just wasteful | `creational-singleton` |

### Structural

| Symptom | Rule |
|---|---|
| An interface you cannot change does not match the one you need | `structural-adapter` |
| Subclasses multiply along two independent dimensions | `structural-bridge` |
| Single items and nested groups need the same operations | `structural-composite` |
| Optional behaviors must be combined around one object | `structural-decorator` |
| Many callers repeat the same calls into a complex subsystem | `structural-facade` |
| Measured memory pressure from many near-identical objects | `structural-flyweight` |
| Access to an object needs laziness, caching, or permission checks | `structural-proxy` |

### Behavioral

| Symptom | Rule |
|---|---|
| Independent checks run in sequence and any can stop the request | `behavioral-chain-of-responsibility` |
| Actions must be queued, logged, undone, or shared by several triggers | `behavioral-command` |
| Callers depend on how a custom collection is stored to traverse it | `behavioral-iterator` |
| Many peers reference each other directly | `behavioral-mediator` |
| State must be restored without exposing internals | `behavioral-memento` |
| A changing set of listeners must react to an event | `behavioral-observer` |
| The same call behaves differently depending on internal status | `behavioral-state` |
| The caller or configuration picks one of several algorithms | `behavioral-strategy` |
| Classes share an algorithm skeleton and differ in a few steps | `behavioral-template-method` |
| New operations are added often over a stable set of types | `behavioral-visitor` |

### Architecture

| Symptom | Rule |
|---|---|
| Business logic imports the framework, DB, or transport | `architecture-clean-hexagonal` |
| Top-level folders name the framework instead of the domain | `architecture-screaming` |
| UI markup is duplicated across granularities | `architecture-atomic-design` |
| One component both fetches data and renders complex markup | `architecture-container-presentational` |
