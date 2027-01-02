# Lint messages: jsx-a11y

Messages that bun lint reports for the examples on each rule page, with the line they point to.

## [jsx-a11y/alt-text](../docs/lint/rules/jsx-a11y/alt-text.md)

- Missing `alt` attribute.
  at: const avatar = <img src={user.photo} />;
- ARIA used where native HTML could suffice.
  at: const divider = <img src="/line.png" role="presentation" />;
- Missing alternative text.
  at: const search = <input type="image" src="/search.png" />;
- Missing alternative text.
  at: const report = <object data="/report.pdf" alt="Annual report" />;
- Invalid `alt` value.
  at: const avatar = <img src={user.photo} alt />;
- Invalid `alt` value.
  at: const logo = <img src="/logo.png" alt={undefined} />;
- Missing `alt` attribute.
  at: const avatar = <Avatar src={user.photo} />;

## [jsx-a11y/anchor-ambiguous-text](../docs/lint/rules/jsx-a11y/anchor-ambiguous-text.md)

- Ambiguous text within anchor, screen reader users rely on link text for context.
  at: const pricing = <p>To see our prices, <a href="/pricing">click here</a>.</p>;
- Ambiguous text within anchor, screen reader users rely on link text for context.
  at: const docs = <a href="/docs">Learn more!</a>;
- Ambiguous text within anchor, screen reader users rely on link text for context.
  at: const home = <a href="/"><img src="/home.png" alt="link" /></a>;
- Ambiguous text within anchor, screen reader users rely on link text for context.
  at: const more = <a href={post.url}>Read more</a>;

## [jsx-a11y/anchor-has-content](../docs/lint/rules/jsx-a11y/anchor-has-content.md)

- Missing accessible content when using `a` elements.
  at: const profile = <a href="/profile" />;
- Missing accessible content when using `a` elements.
  at: const settings = <a href="/settings"><span aria-hidden>Settings</span></a>;
- Missing accessible content when using `a` elements.
  at: const profile = <Link to="/profile" />;

## [jsx-a11y/anchor-is-valid](../docs/lint/rules/jsx-a11y/anchor-is-valid.md)

- Missing `href` attribute for the `a` element.
  at: const home = <a>Home</a>;
- Use of incorrect `href` for the `a` element.
  at: const top = <a href="#">Back to top</a>;
- The `a` element has `href` and `onClick`.
  at: const save = <a href="#" onClick={saveDraft}>Save</a>;
- Missing `href` attribute for the `a` element.
  at: const home = <Link>Home</Link>;

## [jsx-a11y/aria-activedescendant-has-tabindex](../docs/lint/rules/jsx-a11y/aria-activedescendant-has-tabindex.md)

- Elements with `aria-activedescendant` must be tabbable.
  at: <div role="listbox" aria-activedescendant={activeId}>

## [jsx-a11y/aria-props](../docs/lint/rules/jsx-a11y/aria-props.md)

- `aria-labeledby` is not a valid ARIA attribute.
  at: const name = <input aria-labeledby="name-label" />;
- `aria-open` is not a valid ARIA attribute.
  at: const menu = <button aria-open={isOpen}>Menu</button>;

## [jsx-a11y/aria-proptypes](../docs/lint/rules/jsx-a11y/aria-proptypes.md)

- This is not a valid ARIA state and property value for `aria-expanded`.
  at: const toggle = <button aria-expanded="yes">Menu</button>;
- This is not a valid ARIA state and property value for `aria-level`.
  at: const title = <div role="heading" aria-level="two">Billing</div>;
- This is not a valid ARIA state and property value for `aria-sort`.
  at: const column = <th aria-sort="up">Name</th>;
- This is not a valid ARIA state and property value for `aria-live`.
  at: const status = <div aria-live="loud">{message}</div>;

## [jsx-a11y/aria-role](../docs/lint/rules/jsx-a11y/aria-role.md)

- Elements with ARIA roles must use a valid, non-abstract ARIA role.
  at: const picker = <div role="datepicker">{days}</div>;
- Elements with ARIA roles must use a valid, non-abstract ARIA role.
  at: const slider = <div role="range" />;
- Elements with ARIA roles must use a valid, non-abstract ARIA role.
  at: const panel = <div role="">{children}</div>;
- Elements with ARIA roles must use a valid, non-abstract ARIA role.
  at: const toggle = <div role="switch toggle" aria-checked={isOn} tabIndex={0} />;
- Elements with ARIA roles must use a valid, non-abstract ARIA role.
  at: const member = <UserCard role="admin" />;

## [jsx-a11y/aria-unsupported-elements](../docs/lint/rules/jsx-a11y/aria-unsupported-elements.md)

- This element does not support ARIA roles, states, or properties.
  at: <meta charSet="utf-8" aria-hidden="true" />
- This element does not support ARIA roles, states, or properties.
  at: <title role="heading">Dashboard</title>

## [jsx-a11y/autocomplete-valid](../docs/lint/rules/jsx-a11y/autocomplete-valid.md)

- `mail` is not a valid value for `autocomplete`.
  at: const email = <input type="email" autoComplete="mail" />;
- `password` is not a valid value for `autocomplete`.
  at: const password = <input type="password" autoComplete="password" />;
- `mail` is not a valid value for `autocomplete`.
  at: const email = <TextField autoComplete="mail" />;
- `phone` is not a valid value for `autocomplete`.
  at: const phone = <input autoComplete="phone" />;
- `given-name` is not a valid value for `autocomplete`.
  at: const first = <input autoComplete="given-name" />;
- `family-name` is not a valid value for `autocomplete`.
  at: const last = <input autoComplete="family-name" />;
- `mobile tel` is not a valid value for `autocomplete`.
  at: const phone = <input autoComplete="mobile tel" />;
- `section-gift shipping postal-code` is not a valid value for `autocomplete`.
  at: const zip = <input autoComplete="section-gift shipping postal-code" />;

## [jsx-a11y/click-events-have-key-events](../docs/lint/rules/jsx-a11y/click-events-have-key-events.md)

- Enforce a clickable non-interactive element has at least one keyboard event listener.
  at: const row = <div onClick={openDetails}>{item.name}</div>;
- Enforce a clickable non-interactive element has at least one keyboard event listener.
  at: const more = <a onClick={loadMore}>Load more</a>;

## [jsx-a11y/control-has-associated-label](../docs/lint/rules/jsx-a11y/control-has-associated-label.md)

- A control must be associated with a text label.
  at: const close = <button onClick={closeDialog}><img src="/x.svg" /></button>;
- A control must be associated with a text label.
  at: const next = <div role="button" tabIndex={0} onClick={goNext} />;
- A control must be associated with a text label.
  at: const row = <tr><th /><td /></tr>;
- A control must be associated with a text label.
  at: const save = <button><span><b>Save</b></span></button>;
- A control must be associated with a text label.
  at: const remove = <IconButton icon="trash" />;

## [jsx-a11y/heading-has-content](../docs/lint/rules/jsx-a11y/heading-has-content.md)

- Headings must have content and the content must be accessible by a screen reader.
  at: const title = <h1 className="hero" />;
- Headings must have content and the content must be accessible by a screen reader.
  at: const section = <h2><span aria-hidden>Pricing</span></h2>;
- Headings must have content and the content must be accessible by a screen reader.
  at: const title = <Heading level={1} />;

## [jsx-a11y/html-has-lang](../docs/lint/rules/jsx-a11y/html-has-lang.md)

- Missing lang attribute.
  at: return <html><body>{children}</body></html>;
- Missing value for `lang` attribute
  at: return <html lang=""><body>{children}</body></html>;

## [jsx-a11y/iframe-has-title](../docs/lint/rules/jsx-a11y/iframe-has-title.md)

- Missing `title` attribute for the `iframe` element.
  at: const map = <iframe src={mapUrl} />;
- Missing `title` attribute for the `iframe` element.
  at: const video = <iframe src={videoUrl} title="" />;
- Missing `title` attribute for the `iframe` element.
  at: const widget = <iframe {...frameProps} />;
- Missing `title` attribute for the `iframe` element.
  at: const map = <iframe src={mapUrl} title={"Map of " + city} />;
- Missing `title` attribute for the `iframe` element.
  at: const video = <iframe src={videoUrl} title={clip?.name} />;

## [jsx-a11y/img-redundant-alt](../docs/lint/rules/jsx-a11y/img-redundant-alt.md)

- Redundant `alt` attribute.
  at: const cover = <img src="/lighthouse.jpg" alt="Photo of a lighthouse" />;
- Redundant `alt` attribute.
  at: const avatar = <img src={user.photo} alt={`Picture of ${user.name}`} />;
- Redundant `alt` attribute.
  at: const avatar = <Avatar src={user.photo} alt="Photo of the author" />;
- Redundant `alt` attribute.
  at: const trash = <img src="/trash.svg" alt="Trash icon" />;

## [jsx-a11y/interactive-supports-focus](../docs/lint/rules/jsx-a11y/interactive-supports-focus.md)

- Elements with the `button` interactive role must be tabbable.
  at: const save = <div role="button" onClick={saveDraft}>Save</div>;
- Elements with the `tab` interactive role must be focusable.
  at: const tab = <span role="tab" onClick={showBilling}>Billing</span>;
- Elements with the `button` interactive role must be focusable.
  at: const save = <div role="button" onClick={saveDraft}>Save</div>;

## [jsx-a11y/label-has-associated-control](../docs/lint/rules/jsx-a11y/label-has-associated-control.md)

- A form label must be associated with a control.
  at: <label>Email</label>
- A form label must have accessible text.
  at: <label htmlFor="password" />
- A form label must be associated with a control.
  at: <label>
- A form label must be associated with a control.
  at: const field = <label>Email <TextField type="email" /></label>;
- A form label must be associated with a control.
  at: const field = <FieldLabel>Email</FieldLabel>;

## [jsx-a11y/lang](../docs/lint/rules/jsx-a11y/lang.md)

- `lang` attribute must have a valid value.
  at: const wrong = <html lang="english" />;
- `lang` attribute must have a valid value.
  at: const empty = <html lang="" />;
- `lang` attribute must have a valid value.
  at: const missing = <html />;

## [jsx-a11y/media-has-caption](../docs/lint/rules/jsx-a11y/media-has-caption.md)

- Missing `<track>` element with captions inside `<audio>` or `<video>` element
  at: const player = <video src="/intro.mp4" controls />;
- Missing `<track>` element with captions inside `<audio>` or `<video>` element
  at: <video src="/intro.mp4" controls>
- Missing `<track>` element with captions inside `<audio>` or `<video>` element
  at: const player = <Player src="/intro.mp4" />;

## [jsx-a11y/mouse-events-have-key-events](../docs/lint/rules/jsx-a11y/mouse-events-have-key-events.md)

- `onMouseOver` must be accompanied by `onFocus` for accessibility.
  at: <button onMouseOver={showTooltip} onMouseOut={hideTooltip}>
- `onMouseOut` must be accompanied by `onBlur` for accessibility.
  at: <button onMouseOver={showTooltip} onMouseOut={hideTooltip}>
- `onMouseEnter` must be accompanied by `onFocus` for accessibility.
  at: const card = <div onMouseEnter={showPreview} />;

## [jsx-a11y/no-access-key](../docs/lint/rules/jsx-a11y/no-access-key.md)

- No access key attribute allowed.
  at: const save = <button accessKey="s">Save</button>;
- No access key attribute allowed.
  at: const open = <MenuItem accesskey="o" />;

## [jsx-a11y/no-aria-hidden-on-focusable](../docs/lint/rules/jsx-a11y/no-aria-hidden-on-focusable.md)

- `aria-hidden` must not be true on focusable elements.
  at: const close = <button aria-hidden="true" onClick={closeDialog} />;
- `aria-hidden` must not be true on focusable elements.
  at: const panel = <div aria-hidden="true" tabIndex={0} />;

## [jsx-a11y/no-autofocus](../docs/lint/rules/jsx-a11y/no-autofocus.md)

- The `autoFocus` attribute is found here, which can cause usability issues for sighted and non-sighted users.
  at: const search = <input type="search" autoFocus />;
- The `autoFocus` attribute is found here, which can cause usability issues for sighted and non-sighted users.
  at: const search = <SearchBox autoFocus />;

## [jsx-a11y/no-distracting-elements](../docs/lint/rules/jsx-a11y/no-distracting-elements.md)

- Do not use `<marquee>` elements as they can create visual accessibility issues and are deprecated.
  at: const banner = <marquee>Free shipping this week</marquee>;
- Do not use `<blink>` elements as they can create visual accessibility issues and are deprecated.
  at: const warning = <blink>Sale ends today</blink>;

## [jsx-a11y/no-interactive-element-to-noninteractive-role](../docs/lint/rules/jsx-a11y/no-interactive-element-to-noninteractive-role.md)

- Interactive elements should not be assigned non-interactive roles.
  at: const title = <button role="heading" onClick={toggle}>Details</button>;
- Interactive elements should not be assigned non-interactive roles.
  at: const item = <a href="/settings" role="listitem">Settings</a>;
- Interactive elements should not be assigned non-interactive roles.
  at: const chart = <canvas role="img" aria-label="Sales by month" />;

## [jsx-a11y/no-noninteractive-element-interactions](../docs/lint/rules/jsx-a11y/no-noninteractive-element-interactions.md)

- Non-interactive elements should not be assigned mouse or keyboard event listeners.
  at: const item = <li onClick={() => select(user)}>{user.name}</li>;
- Non-interactive elements should not be assigned mouse or keyboard event listeners.
  at: const card = <div role="article" onKeyDown={openCard} />;
- Non-interactive elements should not be assigned mouse or keyboard event listeners.
  at: const photo = <img src={url} alt="" onLoad={fadeIn} />;

## [jsx-a11y/no-noninteractive-element-to-interactive-role](../docs/lint/rules/jsx-a11y/no-noninteractive-element-to-interactive-role.md)

- Non-interactive elements should not be assigned interactive roles.
  at: const title = <h2 role="button" onClick={toggle}>Details</h2>;
- Non-interactive elements should not be assigned interactive roles.
  at: const avatar = <img src={user.photo} alt={user.name} role="link" />;
- Non-interactive elements should not be assigned interactive roles.
  at: const tabs = <ul role="tablist" />;

## [jsx-a11y/no-noninteractive-tabindex](../docs/lint/rules/jsx-a11y/no-noninteractive-tabindex.md)

- `tabIndex` should only be declared on interactive elements.
  at: const summary = <article tabIndex={0}>{post.summary}</article>;
- `tabIndex` should only be declared on interactive elements.
  at: const box = <div tabIndex="0" />;
- `tabIndex` should only be declared on interactive elements.
  at: const panel = <div role="tabpanel" tabIndex={0} />;
- `tabIndex` should only be declared on interactive elements.
  at: const row = <div tabIndex={rowTabIndex} />;
- `tabIndex` should only be declared on interactive elements.
  at: const next = <button tabIndex={rowTabIndex} />;
- `tabIndex` should only be declared on interactive elements.
  at: const cell = <Cell tabIndex={rowTabIndex} />;
- `tabIndex` should only be declared on interactive elements.
  at: const row = <div tabIndex={isActive ? 0 : -1} />;

## [jsx-a11y/no-redundant-roles](../docs/lint/rules/jsx-a11y/no-redundant-roles.md)

- The `button` element has an implicit role of `button`. Defining this explicitly is redundant and should be avoided.
  at: const save = <button role="button">Save</button>;
- The `ul` element has an implicit role of `list`. Defining this explicitly is redundant and should be avoided.
  at: const items = <ul role="list" />;
- The `input` element has an implicit role of `slider`. Defining this explicitly is redundant and should be avoided.
  at: const volume = <input type="range" role="slider" />;
- The `nav` element has an implicit role of `navigation`. Defining this explicitly is redundant and should be avoided.
  at: const menu = <nav role="navigation" />;

## [jsx-a11y/no-static-element-interactions](../docs/lint/rules/jsx-a11y/no-static-element-interactions.md)

- Static HTML elements with event handlers require a role.
  at: const close = <div className="close" onClick={closeDialog}>Close</div>;
- Static HTML elements with event handlers require a role.
  at: const more = <a onClick={loadMore}>Show more</a>;
- Static HTML elements with event handlers require a role.
  at: const card = <div onMouseEnter={showPreview} />;
- Static HTML elements with event handlers require a role.
  at: const cell = <div role={cellRole} onClick={selectCell} />;

## [jsx-a11y/prefer-tag-over-role](../docs/lint/rules/jsx-a11y/prefer-tag-over-role.md)

- Prefer `button` over `role` attribute `button`.
  at: const save = <div role="button" onClick={saveDraft}>Save</div>;
- Prefer `nav` over `role` attribute `navigation`.
  at: const menu = <div role="navigation" />;
- Prefer `h1, h2, h3, h4, h5, h6` over `role` attribute `heading`.
  at: const title = <span role="heading" aria-level={2}>Settings</span>;
- Prefer `article` over `role` attribute `article`.
  at: const post = <Card role="article" />;

## [jsx-a11y/role-has-required-aria-props](../docs/lint/rules/jsx-a11y/role-has-required-aria-props.md)

- `switch` role is missing required aria props `aria-checked`.
  at: const dark = <span role="switch" tabIndex={0} onClick={toggleTheme} />;
- `heading` role is missing required aria props `aria-level`.
  at: const title = <div role="heading">Settings</div>;
- `switch` role is missing required aria props `aria-checked`.
  at: const dark = <input type="checkbox" role="switch" checked={isDark} />;
- `switch` role is missing required aria props `aria-checked`.
  at: const wifi = <span role="switch" {...switchProps} />;

## [jsx-a11y/role-supports-aria-props](../docs/lint/rules/jsx-a11y/role-supports-aria-props.md)

- The attribute `aria-checked` is not supported by the role `link`. This role is implicit on the element `a`.
  at: const filter = <a href="/sale" aria-checked={onSale}>On sale</a>;
- The attribute `aria-expanded` is not supported by the role `list`. This role is implicit on the element `ul`.
  at: const items = <ul aria-expanded={isOpen} />;
- The attribute `aria-required` is not supported by the role `button`.
  at: const save = <div role="button" aria-required="true" />;

## [jsx-a11y/scope](../docs/lint/rules/jsx-a11y/scope.md)

- The `scope` prop can only be used on `<th>` elements
  at: <td scope="row">Total</td>

## [jsx-a11y/tabindex-no-positive](../docs/lint/rules/jsx-a11y/tabindex-no-positive.md)

- Avoid positive integer values for `tabIndex`.
  at: <input name="email" tabIndex={2} />
- Avoid positive integer values for `tabIndex`.
  at: <input name="name" tabIndex="1" />
