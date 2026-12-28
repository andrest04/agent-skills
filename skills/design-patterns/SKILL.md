---
name: design-patterns
description: "Chooses the simplest design pattern or architecture that solves a concrete problem, or recommends none. Use when picking or comparing GoF patterns, reviewing SOLID violations, applying Clean, Hexagonal or Screaming Architecture, structuring UI with atomic design or container/presentational, refactoring for maintainability, or when code looks over-engineered. Also use for \"patrón de diseño\" requests."
license: MIT
metadata:
  author: andrest04
  version: "1.1.1"
---

## Activation Contract

Load when picking a design pattern for a concrete problem, reviewing code for SOLID violations, choosing between Clean/Hexagonal/Screaming Architecture, structuring UI with atomic design or container/presentational, refactoring for maintainability, or when a pattern is proposed with no forcing problem behind it.

## Hard Rules

- Name the forcing problem before naming a pattern: what varies, what must stay closed to change.
- Indirection that removes no duplication and isolates no real axis of change is over-engineering — reject it.
- "No pattern" is a valid answer. Prefer the rule's simpler alternative unless you can state why it fails here.
- Apply a SOLID principle only when its violation causes a real symptom (rigidity, fragility, immobility) — not as a checklist.
- Clean/Hexagonal Architecture: dependencies point inward only; domain/use-case code imports nothing from framework, DB, or transport.
- Screaming Architecture: top-level folders name the business domain (`billing/`), never the framework (`controllers/`).
- Atomic design layers (atoms → molecules → organisms → templates → pages) compose upward only.
- Container/presentational: presentational components take only props and render; containers own state, side effects, and data fetching.

## Decision Gates

If several rows match, read each matching file.

| Situation | Read |
|---|---|
| A concrete symptom, no pattern chosen yet | `rules/guide-selection.md` |
| Two or more patterns seem to fit | `rules/guide-lookalikes.md` |
| SOLID review, a SOLID principle cited as justification, or rigid/fragile code | `rules/guide-solid.md` |
| A pattern or architecture is already named or proposed | Its rule file, starting with "Avoid when" |

## Execution Steps

1. State the forcing problem in one sentence: what changes, what must not break.
2. Read the guide matching the Decision Gate, then only the rule files of the candidate patterns.
3. Check "Avoid when" and "Simpler alternative" for each candidate; stop at the simplest option that solves the problem.
4. If code already violates the pattern's shape, cite the violation (file/line) before the fix.
5. Confirm the pattern doesn't cross an existing architecture boundary (e.g., a Strategy inside a Hexagonal domain layer must not import infra).

## Output Contract

Report: forcing problem, pattern proposed (or "no pattern"), simpler alternative considered and why it was accepted or rejected, one-sentence trade-off, file/line of any violation found (omit when no code was provided). If the simpler alternative is a lighter form of the pattern (e.g., a wrapper function for Decorator), name the pattern and say "lightweight form".

## References

- `rules/guide-*.md` (3) — symptom-to-pattern selection, lookalike comparison, SOLID.
- `rules/creational-*.md` (5), `rules/structural-*.md` (7), `rules/behavioral-*.md` (10) — GoF patterns, one per file.
- `rules/architecture-*.md` (4) — Clean/Hexagonal, Screaming, Atomic Design, Container/Presentational.
