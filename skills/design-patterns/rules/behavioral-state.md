---
title: State
category: Behavioral
tags: design-patterns, gof, behavioral
source: https://refactoring.guru/design-patterns/state
---

## State

**Intent**: Lets an object change its behavior when its internal state changes, as if it changed class.

**Problem → Solution**: A state machine built from ever-growing conditional statements becomes hard to maintain as states and state-dependent behaviors multiply → extract each state's behavior into its own class and have the context delegate to whichever state object is currently active.

**Avoid when**: The state machine has only a few states and rarely changes.

**Simpler alternative**: A union/enum status with one `switch`, or a transition table.

**Before**:

```ts
class Post {
  status = "draft";

  publish() {
    if (this.status === "draft") this.status = "review";
    else if (this.status === "review") this.status = "published";
  }
}
```

**After**:

```ts
interface PostState {
  publish(post: Post): void;
}

const published: PostState = { publish: () => {} };
const review: PostState = { publish: (post) => { post.state = published; } };
const draft: PostState = { publish: (post) => { post.state = review; } };

class Post {
  state: PostState = draft;

  publish() {
    this.state.publish(this);
  }
}
```
