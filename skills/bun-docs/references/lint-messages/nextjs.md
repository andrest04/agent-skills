# Lint messages: nextjs

Messages that bun lint reports for the examples on each rule page, with the line they point to.

## [@next/next/google-font-display](../docs/lint/rules/nextjs/google-font-display.md)

- A font-display parameter is missing (adding `&display=optional` is recommended).
  at: const font = <link href="https://fonts.googleapis.com/css2?family=Inter" rel="stylesheet" />;
- `block` is not a recommended font-display value.
  at: const font = <link href="https://fonts.googleapis.com/css2?family=Inter&display=block" rel="stylesheet" />;

## [@next/next/google-font-preconnect](../docs/lint/rules/nextjs/google-font-preconnect.md)

- `rel="preconnect"` is missing from Google Font.
  at: const hint = <link href="https://fonts.gstatic.com" />;
- `rel="preconnect"` is missing from Google Font.
  at: const hint = <link rel="preload" href="https://fonts.gstatic.com" />;

## [@next/next/inline-script-id](../docs/lint/rules/nextjs/inline-script-id.md)

- `next/script` components with inline content must specify an `id` attribute.
  at: return <Script>{`window.startedAt = Date.now();`}</Script>;
- `next/script` components with inline content must specify an `id` attribute.
  at: return <Script dangerouslySetInnerHTML={{ __html: "window.startedAt = Date.now();" }} />;

## [@next/next/next-script-for-ga](../docs/lint/rules/nextjs/next-script-for-ga.md)

- Prefer `next/script` component when using the inline script for Google Analytics.
  at: return <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX" />;
- Prefer `next/script` component when using the inline script for Google Analytics.
  at: <script

## [@next/next/no-assign-module-variable](../docs/lint/rules/nextjs/no-assign-module-variable.md)

- Do not assign to the variable `module`.
  at: const module = await import("./charts.js");

## [@next/next/no-async-client-component](../docs/lint/rules/nextjs/no-async-client-component.md)

- Prevent client components from being async functions.
  at: export default async function Profile({ id }) {
- Prevent client components from being async functions.
  at: const Profile = async ({ id }) => {

## [@next/next/no-before-interactive-script-outside-document](../docs/lint/rules/nextjs/no-before-interactive-script-outside-document.md)

- next/script's `beforeInteractive` strategy should not be used outside of `pages/_document.js`
  at: return <Script src="https://example.com/consent.js" strategy="beforeInteractive" />;

## [@next/next/no-css-tags](../docs/lint/rules/nextjs/no-css-tags.md)

- Do not include stylesheets manually.
  at: <link rel="stylesheet" href="/styles/site.css" />

## [@next/next/no-document-import-in-page](../docs/lint/rules/nextjs/no-document-import-in-page.md)

- `<Document />` from `next/document` should not be imported outside of `pages/_document.js`. See: nextjs.org/docs/messages/no-document-import-in-page
  at: import { Head } from "next/document";

## [@next/next/no-duplicate-head](../docs/lint/rules/nextjs/no-duplicate-head.md)

- Do not include multiple instances of `<Head/>`
  at: <Head>

## [@next/next/no-head-element](../docs/lint/rules/nextjs/no-head-element.md)

- Do not use `<head>` element. Use `<Head />` from `next/head` instead.
  at: <head>

## [@next/next/no-head-import-in-document](../docs/lint/rules/nextjs/no-head-import-in-document.md)

- Prevent usage of `next/head` in `pages/_document.js`.
  at: import Head from "next/head";

## [@next/next/no-html-link-for-pages](../docs/lint/rules/nextjs/no-html-link-for-pages.md)

- Do not use `<a>` elements to navigate between Next.js pages.
  at: return <a href="/about">About</a>;
- Do not use `<a>` elements to navigate between Next.js pages.
  at: return <a href="/api/logout">Log out</a>;

## [@next/next/no-img-element](../docs/lint/rules/nextjs/no-img-element.md)

- Using `<img>` could result in slower LCP and higher bandwidth.
  at: return <img src="/avatars/default.png" alt={user.name} />;

## [@next/next/no-page-custom-font](../docs/lint/rules/nextjs/no-page-custom-font.md)

- Custom fonts not added in `pages/_document.js` will only load for a single page. This is discouraged.
  at: <link href="https://fonts.googleapis.com/css2?family=Inter&display=optional" rel="stylesheet" />
- Using `<link />` outside of `<Head>` will disable automatic font optimization. This is discouraged.
  at: return <link href="https://fonts.googleapis.com/css2?family=Inter&display=optional" rel="stylesheet" />;

## [@next/next/no-script-component-in-head](../docs/lint/rules/nextjs/no-script-component-in-head.md)

- Prevent usage of `next/script` in `next/head` component.
  at: <Head>

## [@next/next/no-styled-jsx-in-document](../docs/lint/rules/nextjs/no-styled-jsx-in-document.md)

- `styled-jsx` should not be used in `pages/_document.js`
  at: <style jsx>{`

## [@next/next/no-sync-scripts](../docs/lint/rules/nextjs/no-sync-scripts.md)

- Prevent synchronous scripts.
  at: return <script src="https://example.com/payments.js" />;

## [@next/next/no-title-in-document-head](../docs/lint/rules/nextjs/no-title-in-document-head.md)

- Prevent usage of `<title>` with `Head` component from `next/document`.
  at: <Head>

## [@next/next/no-typos](../docs/lint/rules/nextjs/no-typos.md)

- `getStaticProp` may be a typo. Did you mean `getStaticProps`?
  at: export async function getStaticProp() {
- `getserverSideProps` may be a typo. Did you mean `getServerSideProps`?
  at: export const getserverSideProps = async ({ req }) => {

## [@next/next/no-unwanted-polyfillio](../docs/lint/rules/nextjs/no-unwanted-polyfillio.md)

- Using polyfill.io is a security risk due to a supply chain attack in 2024.
  at: return <script src="https://polyfill.io/v3/polyfill.min.js?features=IntersectionObserver" />;
- No duplicate polyfills from Polyfill.io are allowed. fetch, Array.prototype.at are already shipped with Next.js.
  at: return <Script src="https://cdnjs.cloudflare.com/polyfill/v3/polyfill.min.js?features=fetch,Array.prototype.at" />;
