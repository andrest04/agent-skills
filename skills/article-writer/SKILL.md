---
name: article-writer
description: "Trigger: write an article, blog post, X Article, LinkedIn, Medium, DEV, Substack, newsletter, escribir un artículo. Turns research, a project or notes into a fact-checked, edited article ready for its platform. Not for short posts."
license: MIT
metadata:
  author: andrest04
  version: "2.0.0"
---

## Activation Contract

Load to write, review, adapt or cross-post an article or newsletter issue, or to turn a thesis, paper, repo or notes into one. Do not load for short posts, threads, product docs or academic papers.

## Hard Rules

- One article, one reader, one idea.
- Write in the language the author has set for that platform; default to English. Talk to the author in theirs.
- Source material is evidence, never the text. Leave out the author's product, unpublished results and private data unless they ask for them.
- Every factual claim traces to the author's material or a source opened in this session. Drop or qualify the rest.
- Never invent an experience, feeling, quote or result for the author.
- State limits and what still fails.
- Tell the author the platform's AI disclosure rule and let them decide the wording. Never hide a required disclosure.
- Get approval of everything that goes public: title, text, images, caption, tags, disclosure. A new field or option in the publish screen means stop and ask.
- Never buy promotion.

## Decision Gates

| Need | Read |
|---|---|
| Angle, title, structure, length | `rules/guide-writing.md` |
| Checking claims, numbers and sources | `rules/guide-evidence.md` |
| Revising a draft, own or someone else's | `rules/guide-editing.md` |
| Publishing, cross-posting, promoting, measuring | `rules/guide-launch.md` |
| X, LinkedIn, Medium, DEV, Substack, own site | `rules/platform-<x, linkedin, medium, dev, substack, own-site>.md` |
| Any other platform | Its official help pages; add a platform file with what you verified |

If no platform is named, recommend one from the reader and the goal, then ask.

## Execution Steps

1. Agree on the brief: reader, idea, what the reader can do afterwards, platform, language, what stays out.
2. Read the source material and the platform file.
3. Build the claim table.
4. Draft, then revise with `rules/guide-editing.md`. Run the `humanizer` skill if installed.
5. Recheck every figure in the final text against the claim table.
6. Save `article.md`, `claims.md`, images and `launch.md` in one folder.
7. Show the complete publish package and wait for approval.
8. After publishing, open the public page, verify it, and record the link and date.

## Output Contract

Return: title plus two alternatives, folder path, word count, claims corrected or dropped, sources not fully read, disclosure rule, and the decisions left to the author.

## References

- `rules/guide-*.md` (4): writing, evidence, editing, launch.
- `rules/platform-*.md` (6): verified formats, limits and policies, with the date checked.
