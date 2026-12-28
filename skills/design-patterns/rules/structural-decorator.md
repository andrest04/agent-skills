---
title: Decorator
category: Structural
tags: design-patterns, gof, structural
source: https://refactoring.guru/design-patterns/decorator
---

## Decorator

**Intent**: Attaches new behavior to an object by wrapping it in objects that carry that behavior, as an alternative to subclassing.

**Problem → Solution**: Supporting many combinations of optional behavior (e.g. notification types) through inheritance produces a combinatorial explosion of subclasses → use composition and wrapping instead, layering decorators that share the wrapped object's interface.

**Avoid when**: You need to remove one specific wrapper from an existing stack, need order-independent decorator behavior, or the layered setup code would get too ugly to justify it.

**Simpler alternative**: A higher-order function that wraps the original, or direct code when there is one fixed combination.

**Before**:

```ts
class LoggedHttpClient extends HttpClient {}
class RetryingHttpClient extends HttpClient {}
class LoggedRetryingHttpClient extends HttpClient {}
```

**After**:

```ts
interface Client {
  get(url: string): Promise<string>;
}

const withLogging = (inner: Client): Client => ({
  get(url) {
    console.log("GET", url);
    return inner.get(url);
  },
});

const withRetry = (inner: Client): Client => ({
  get: (url) => inner.get(url).catch(() => inner.get(url)),
});

const client = withLogging(withRetry(httpClient));
```
