---
title: DEV (dev.to)
category: Platform
tags: articles, dev.to, markdown
---

## DEV (dev.to)

Checked 2026-12-28: [editor guide](https://dev.to/p/editor_guide), [AI guidelines](https://dev.to/guidelines-for-ai-assisted-articles-on-dev).

- **Fits:** tutorials, debugging stories, tools, anything with code.
- **AI disclosure is required** in the post when it was generated or assisted by AI, and facts must be checked first. The editor guide also lists `ai_disclosure_level`: `not_disclosed`, `no_ai`, `some_ai`, `fully_autonomous`.
- **Format:** Markdown with front matter and `{% embed URL %}`. Start sections at level two.
- **Cover:** 1000x420, set as a URL in `cover_image`.
- **Tags:** up to four.
- **Cross-posting:** `canonical_url` in the front matter.
- **Not confirmed:** title and body limits.

```yaml
---
title: "..."
published: false
tags: security, webdev
cover_image: https://...
canonical_url: https://...
ai_disclosure_level: some_ai
---
```

Keep `published: false` until the author approves.
