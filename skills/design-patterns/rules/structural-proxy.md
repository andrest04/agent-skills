---
title: Proxy
category: Structural
tags: design-patterns, gof, structural
source: https://refactoring.guru/design-patterns/proxy
---

## Proxy

**Intent**: Provides a substitute for another object that implements the same interface, to control access to it.

**Problem → Solution**: A resource-intensive object isn't always needed and access to it must be controlled without changing its interface → create a proxy class implementing the same interface that intercepts requests and delegates to the real object as needed.

**Avoid when**: Nothing needs to be controlled around the call (no lazy loading, caching, access control, or remote access), or the added latency is unacceptable.

**Simpler alternative**: Memoize or guard inside the function itself, or use a lazy field. Keep the proxy when you cannot edit the class, or when the control (e.g. authorization) must stay out of its business logic.
