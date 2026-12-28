---
title: Chain of Responsibility
category: Behavioral
tags: design-patterns, gof, behavioral
source: https://refactoring.guru/design-patterns/chain-of-responsibility
---

## Chain of Responsibility

**Intent**: Passes a request along a chain of handlers until one of them handles it.

**Problem → Solution**: Sequential checks (e.g. order validation) become increasingly bloated and hard to maintain as requirements are added → turn each check into a standalone handler linked into a chain, where each handler decides to process the request or forward it to the next.

**Avoid when**: Every request must be handled and there is no default handler to end the chain, or the checks are few and their order never changes. Risk: a request can end up unhandled.

**Simpler alternative**: An array of check functions run in a loop, stopping at the first failure.
