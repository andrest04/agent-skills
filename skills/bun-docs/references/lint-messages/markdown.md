# Lint messages: markdown

Messages that bun lint reports for the examples on each rule page, with the line they point to.

## [markdown/fenced-code-language](../docs/lint/rules/markdown/fenced-code-language.md)

- Missing code block language.
  at: ```
- Code block language `javascript` is not allowed.
  at: ```javascript

## [markdown/fenced-code-meta](../docs/lint/rules/markdown/fenced-code-meta.md)

- Missing code block metadata.
  at: ```js
- Code block metadata is not allowed.
  at: ```js title="server.js"

## [markdown/heading-increment](../docs/lint/rules/markdown/heading-increment.md)

- Heading level skipped from 1 to 3.
  at: ### With Homebrew

## [markdown/no-bare-urls](../docs/lint/rules/markdown/no-bare-urls.md)

- Unexpected bare URL. Use autolink (<URL>) or link ([text](URL)) instead.
  at: See https://bun.com/docs or write to hello@example.com.

## [markdown/no-duplicate-definitions](../docs/lint/rules/markdown/no-duplicate-definitions.md)

- Unexpected duplicate definition `guide` (label: `Guide`) found. First defined at line 3 (label: `guide`).
  at: [Guide]: https://example.com/v2
- Unexpected duplicate footnote definition `1` (label: `1`) found. First defined at line 3 (label: `1`).
  at: [^1]: On macOS.

## [markdown/no-duplicate-headings](../docs/lint/rules/markdown/no-duplicate-headings.md)

- Duplicate heading `Options` found.
  at: ## Options

## [markdown/no-empty-definitions](../docs/lint/rules/markdown/no-empty-definitions.md)

- Unexpected empty definition `guide` (label: `guide`) found.
  at: [guide]: <>
- Unexpected empty definition `reference` (label: `reference`) found.
  at: [reference]: #
- Unexpected empty footnote definition `1` (label: `1`) found.
  at: [^1]:

## [markdown/no-empty-images](../docs/lint/rules/markdown/no-empty-images.md)

- Unexpected empty image found.
  at: ![The dashboard]()
- Unexpected empty image found.
  at: ![The dashboard](#)
- Unexpected empty image found.
  at: ![The dashboard](<>)

## [markdown/no-empty-links](../docs/lint/rules/markdown/no-empty-links.md)

- Unexpected empty link found.
  at: Read the [guide]().
- Unexpected empty link found.
  at: Read the [guide](#).
- Unexpected empty link found.
  at: Read the [guide](<>).

## [markdown/no-html](../docs/lint/rules/markdown/no-html.md)

- HTML element `div` is not allowed.
  at: <div align="center">
- HTML element `kbd` is not allowed.
  at: Press <kbd>Enter</kbd>.
- HTML element `KBD` is not allowed.
  at: Press <KBD>Enter</KBD>.

## [markdown/no-invalid-label-refs](../docs/lint/rules/markdown/no-invalid-label-refs.md)

- Label reference `guide` is invalid due to white space between [ and ].
  at: Read the [guide][ ].

## [markdown/no-missing-atx-heading-space](../docs/lint/rules/markdown/no-missing-atx-heading-space.md)

- Missing space after hash(es) on ATX style heading.
  at: #Install
- Missing space after hash(es) on ATX style heading.
  at: ##With Homebrew
- Missing space before hash(es) on ATX style heading.
  at: # Install#

## [markdown/no-missing-label-refs](../docs/lint/rules/markdown/no-missing-label-refs.md)

- Label reference `guide` not found.
  at: Read the [guide] and [the reference][ref].
- Label reference `ref` not found.
  at: Read the [guide] and [the reference][ref].

## [markdown/no-missing-link-fragments](../docs/lint/rules/markdown/no-missing-link-fragments.md)

- Link fragment `#usage` does not reference a heading or anchor in this document.
  at: See [usage](#usage).
- Link fragment `#Usage` does not reference a heading or anchor in this document.
  at: See [usage](#Usage).

## [markdown/no-multiple-h1](../docs/lint/rules/markdown/no-multiple-h1.md)

- Unexpected additional H1 heading found.
  at: # Install
- Unexpected additional H1 heading found.
  at: <h1>Install</h1>

## [markdown/no-reference-like-urls](../docs/lint/rules/markdown/no-reference-like-urls.md)

- Unexpected resource link (`[text](url)`) with URL that matches a definition identifier. Use `[text][id]` syntax instead.
  at: Read [the guide](guide).
- Unexpected resource image (`![text](url)`) with URL that matches a definition identifier. Use `[text][id]` syntax instead.
  at: ![The logo](logo)

## [markdown/no-reversed-media-syntax](../docs/lint/rules/markdown/no-reversed-media-syntax.md)

- Unexpected reversed syntax found. Use [label](URL) syntax instead.
  at: Read (the guide)[https://example.com/guide].
- Unexpected reversed syntax found. Use [label](URL) syntax instead.
  at: !(The logo)[./logo.png]

## [markdown/no-space-in-emphasis](../docs/lint/rules/markdown/no-space-in-emphasis.md)

- Unexpected space around emphasis marker.
  at: This is ** important**.
- Unexpected space around emphasis marker.
  at: This is _important _.
- Unexpected space around emphasis marker.
  at: This is *** very important***.
- Unexpected space around emphasis marker.
  at: This is ~~ gone~~.

## [markdown/no-unused-definitions](../docs/lint/rules/markdown/no-unused-definitions.md)

- Unexpected unused definition `guide` (label: `guide`) found.
  at: [guide]: https://example.com/guide
- Unexpected unused footnote definition `1` (label: `1`) found.
  at: [^1]: On Linux.

## [markdown/require-alt-text](../docs/lint/rules/markdown/require-alt-text.md)

- Alternative text for image is required.
  at: ![](./dashboard.png)
- Alternative text for image is required.
  at: ![][dashboard]
- Alternative text for image is required.
  at: <img src="./dashboard.png">

## [markdown/table-column-count](../docs/lint/rules/markdown/table-column-count.md)

- Table column count mismatch (Expected: 2, Actual: 3), extra data starting here will be ignored.
  at: | api  | 3000 | internal |
- Table column count mismatch (Expected: 2, Actual: 1), row might be missing data.
  at: | web  |
