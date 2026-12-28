---
title: SOLID
category: Guide
tags: solid, design-principles, code-review
---

## SOLID

Report a violation only when its symptom is visible in the code or its change history. Try the smallest fix before a pattern.

| Principle | Symptom | Smallest fix | Pattern if the fix is not enough |
|---|---|---|---|
| Single Responsibility | Unrelated change requests keep editing the same class | Extract the unrelated part into its own function or module | Facade over the extracted parts |
| Open/Closed | Each new variant edits the same conditional in several places | Centralize it in one map or `switch`; if several operations each branch on the same status, go straight to the pattern | Strategy, State, or Factory Method |
| Liskov Substitution | A subclass throws on, ignores, or narrows an inherited method; callers check the concrete type | Remove the inheritance and use composition | Strategy or Decorator |
| Interface Segregation | Implementers stub methods they do not need | Split the interface by caller | Adapter for interfaces you cannot change |
| Dependency Inversion | Business logic cannot be tested without a real DB, network, or framework | Pass the dependency as a parameter | Ports and adapters (`architecture-clean-hexagonal`) |

### Not a violation

- A class with several methods that all change for the same reason.
- One `switch` in one place over a small, stable set of cases.
- A concrete dependency on a stable standard library type.
- An interface that would have a single implementation and no test or boundary that needs it.
