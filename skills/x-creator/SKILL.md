---
name: x-creator
description: "Trigger: X, Twitter, tweet, post or thread for X, grow on X, X monetization, clips, crecer en X, publicar en X. Plans and writes X content with X's Creator Academy advice and payout rules."
license: MIT
metadata:
  author: andrest04
  version: "1.0.0"
---

## Activation Contract

Load to plan, write, review or measure anything for X: posts, threads, replies, clips, Article promotion, livestreams, monetization. To write the body of an Article, load `article-writer` as well.

## Hard Rules

- The author's own channel rules win over this skill. Name the conflict once, then follow the author.
- Never ask for likes, replies, bookmarks, follows or reposts. A real question about the topic is fine.
- Every post adds something of the author's: a judgment, explanation, test, example or joke. If it would be worth the same without them, repost instead.
- Never invent a number, result, quote or experience.
- No bought, automated or exchanged engagement, and no automated replies.
- Say which advice is X's opinion, which is a written rule, and which the author has measured.
- Get approval of the exact text and media before anything goes public.
- Requirements and features change: check the live page before quoting one.

## Decision Gates

| Need | Read |
|---|---|
| What to do now, weekly routine, replies, measuring | `rules/guide-growth.md` |
| Posts and threads | `rules/guide-posts.md` |
| Payouts, originality, what disqualifies content | `rules/guide-rewards.md` |
| Promoting an Article | `rules/feature-articles.md` |
| Clips and long video | `rules/feature-clipping.md` |
| Subscriptions, Exclusive Threads | `rules/feature-subscriptions.md` |
| Livestreams | `rules/feature-live.md` |
| Grok images, video or Bot | `rules/feature-grok.md` |

## Execution Steps

1. Read the author's channel rules and recent results, if any.
2. Find the stage in `rules/guide-growth.md`. Drop any feature the account cannot use yet.
3. Agree on one reader and one point per piece. Read the matching rule file.
4. Draft in the author's language and voice. Run the `humanizer` skill if installed.
5. Check the draft against the Hard Rules and the checklist in `rules/guide-rewards.md`.
6. Show the full package: text, media, audience, link position, time, follow-ups. Wait for approval.
7. After publishing, open the live post, verify it, and record its link and review date.

## Output Contract

Return: the text ready to paste, media needed, what the author adds, follow-up plan, review date, and any rule or author conflict found.

## References

- `rules/guide-*.md` (3): growth, posts, rewards.
- `rules/feature-*.md` (5): Articles, clipping, subscriptions, live, Grok.
- `rules/sources.md`: official pages and the date each was read.
