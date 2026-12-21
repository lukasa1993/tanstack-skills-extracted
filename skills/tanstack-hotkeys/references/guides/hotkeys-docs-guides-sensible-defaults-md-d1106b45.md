# Sensible Defaults

<a id="source-hotkeys-docs-guides-sensible-defaults-md"></a>

Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

[Topic index](../other-guides.md) · [Source provenance](../SOURCES.md)

Keyboard shortcuts should not require five options on every call. Without any configuration, `Mod+S` maps to Command+S on macOS and Control+S elsewhere, keeps the browser's Save Page dialog closed, continues working while typing inside a `<textarea>`, and matches across international keyboard layouts.

The guides in this section explain *why* each default works the way it does, so you know what runs under the hood and when to override it:

- **This page:** a quick overview of every default, plus event timing, targets, sequence timeouts, and duplicate warnings.
- **[Inputs & Browser Behavior](./hotkeys-docs-guides-inputs-and-browser-defaults-md-3a8c8c9b.md#source-hotkeys-docs-guides-inputs-and-browser-defaults-md):** how `ignoreInputs: 'auto'` protects text fields and native controls, and how `preventDefault` and `stopPropagation` interact with the browser.
- **[Key Matching & Layouts](./hotkeys-docs-guides-key-matching-and-layouts-md-d49c59c5.md#source-hotkeys-docs-guides-key-matching-and-layouts-md):** how `Mod`, exact modifiers, logical vs. physical keys, `AltGr`, IME composition, and layout fallbacks work.

## At a glance

| Behavior | Default | Change it with | Deep dive |
| --- | --- | --- | --- |
| `Mod` modifier | Command on macOS, Control on Windows and Linux | `platform` | [`Mod` follows the OS](./hotkeys-docs-guides-key-matching-and-layouts-md-d49c59c5.md#source-hotkeys-docs-guides-key-matching-and-layouts-md) |
| Key identity | Character the key types (`event.key`), with layout fallbacks | `[KeyS]` physical bindings | [Logical vs. physical keys](./hotkeys-docs-guides-key-matching-and-layouts-md-d49c59c5.md#source-hotkeys-docs-guides-key-matching-and-layouts-md) |
| Modifiers | Exact match required | List every modifier in the binding | [Modifiers must match exactly](./hotkeys-docs-guides-key-matching-and-layouts-md-d49c59c5.md#source-hotkeys-docs-guides-key-matching-and-layouts-md) |
| Typing in inputs | Single keys and `Shift` or `Alt` chords ignored; `Control`/`Meta` chords, `Escape`, function keys, and media keys fire | `ignoreInputs` | [Typing in inputs](./hotkeys-docs-guides-inputs-and-browser-defaults-md-3a8c8c9b.md#source-hotkeys-docs-guides-inputs-and-browser-defaults-md) |
| Browser behavior | Calls `preventDefault()` and `stopPropagation()` when matched | `preventDefault`, `stopPropagation` | [Preventing browser actions](./hotkeys-docs-guides-inputs-and-browser-defaults-md-3a8c8c9b.md#source-hotkeys-docs-guides-inputs-and-browser-defaults-md) |
| Disabled or inactive hotkeys | Browser acts on the key | `preventDefault: 'always'` | [Hotkeys that cannot fire](./hotkeys-docs-guides-inputs-and-browser-defaults-md-3a8c8c9b.md#source-hotkeys-docs-guides-inputs-and-browser-defaults-md) |
| When a chord fires | On `keydown`, and repeats while held | `eventType`, `requireReset` | [Chords fire on `keydown`](./hotkeys-docs-guides-sensible-defaults-md-d1106b45.md#chords-fire-on-keydown-and-repeat-while-held) |
| Listener target | `document` | `target` | [Listeners attach to `document`](./hotkeys-docs-guides-sensible-defaults-md-d1106b45.md#listeners-attach-to-document-in-the-bubble-phase) |
| Event phase | Bubble phase (after widget handlers inside `target`) | `capture` | [Bubble phase vs. `capture: true`](./hotkeys-docs-guides-sensible-defaults-md-d1106b45.md#bubble-phase-vs-capture-true) |
| Already-prevented keys | Hotkeys still fire | `ignoreDefaultPrevented` | [Skip already-handled keys](./hotkeys-docs-guides-ui-libraries-and-overlays-md-6fab8fb2.md#source-hotkeys-docs-guides-ui-libraries-and-overlays-md) |
| Sequence step timeout | 1 second (`1000` ms) | `timeout` | [Sequences allow 1 second](./hotkeys-docs-guides-sensible-defaults-md-d1106b45.md#sequences-allow-1-second-between-steps) |
| Hotkey hints | Show after a modifier is held, or a sequence is started, for 250 ms | `delay`, `hotkeyHintMode` | [Hotkey hints wait 250 milliseconds](./hotkeys-docs-guides-sensible-defaults-md-d1106b45.md#hotkey-hints-wait-250-milliseconds) |
| Duplicate registrations | Allowed, with a development console warning | `conflictBehavior` | [Duplicate registrations warn](./hotkeys-docs-guides-sensible-defaults-md-d1106b45.md#duplicate-registrations-warn-in-development) |
| Recording | Portable names with physical fallbacks; `Escape`, `Tab`, and blur cancel | `recordBy`, `recordTab`, `cancelOnBlur` | [Recording defaults](./hotkeys-docs-guides-sensible-defaults-md-d1106b45.md#defaults-for-other-features) |
| Held key state | Resets on window blur, tab switch, context menu, and macOS `Command` release | Automatic | [Held key defaults](./hotkeys-docs-guides-sensible-defaults-md-d1106b45.md#defaults-for-other-features) |
| Display formatting | Symbols on macOS (`⇧ ⌘ S`), text elsewhere (`Ctrl+Shift+S`) | Label formatter options | [Display defaults](./hotkeys-docs-guides-sensible-defaults-md-d1106b45.md#defaults-for-other-features) |

## Chords fire on `keydown` and repeat while held

By default, chords fire on `keydown` and repeat on every OS auto-repeat tick while the user holds the key down. That matches how native apps handle repeatable actions like holding `Mod+Z` to undo several steps or holding an arrow key to scroll.

Two options cover the cases where repeat is not what you want:

- **Prevent repeat (`requireReset: true`).** Best for toggles such as opening and closing a sidebar or panel, where holding the key would flicker the UI. The hotkey fires once and waits until the user releases the key or a modifier, or starts a fresh non-repeat press. Relying on a fresh press as well as `keyup` prevents keys from getting stuck when macOS drops `keyup` events while `Command` is held.
- **Fire on release (`eventType: 'keyup'`).** Fires when the user releases the key or one of its modifiers after a matching press, as long as no other key was pressed in between. Even on `keyup`, the library still prevents the browser's `keydown` default action unless you set `preventDefault: false`, and it still fires reliably when macOS drops keyups under `Command`.

## Listeners attach to `document` in the bubble phase

Hotkeys listen on `document` by default so shortcuts work regardless of which element has focus. Internally, TanStack Hotkeys attaches at most one `keydown` and one `keyup` listener per target (plus a capture pair if any hotkey uses `capture: true`), no matter how many shortcuts you register.

- Pass an element `target` to scope a shortcut to focus inside that element, adding `tabIndex={0}` if the container is not natively focusable.
- Same-origin iframes and popups work too. Pass their `document`, `window`, or an element inside them as `target`, and `ignoreInputs` follows automatically.
- During server rendering, no DOM listeners are attached.

### Bubble phase vs. `capture: true`

Listening in the bubble phase means a focused widget's own `onKeyDown` handler runs before your hotkey and can call `stopPropagation()` to claim the key.

One quirk to keep in mind for delegated event frameworks (React, Svelte, Solid, and Octane): those frameworks attach their own `onKeyDown` listeners at the app root or `document`. Because of that, an element-targeted hotkey runs after delegated handlers on the page, and calling `stopPropagation()` on an element hotkey will not block an outer framework `onKeyDown`.

When an app-level shortcut must run *before* a focused widget sees the key, such as `Mod+Backspace` closing a panel before a tab strip handles Backspace, set `capture: true`. It works for both `keydown` and `keyup` and still respects `ignoreInputs`.

## Sequences allow 1 second between steps

A multi-key sequence like `['G', 'G']` completes when each step arrives within `1000` ms (`timeout`). One second is long enough to feel comfortable for two-hand sequences without holding stale partial state for too long.

While a sequence is in progress:

- Standalone modifiers (`Shift`), lock keys (`CapsLock`, `NumLock`), `Fn`, and dead keys do not reset progress unless they match a step of another sequence. That lets sequences like `['Shift+R', 'Shift+T']` work naturally.
- Key auto-repeat never counts as a second step, so holding `G` will not trigger `['G', 'G']`.
- Pressing an unrelated key clears progress, unless that key matches the sequence's first step. If it does, it starts a fresh attempt right away, so typing `G X G G` still triggers `['G', 'G']`.
- Progress clears automatically when the timeout expires so pending-key UI indicators disappear on time.

## Hotkey hints wait 250 milliseconds

A hint, such as a `<kbd>` badge next to a button, shows once the user has held one of the hotkey's modifiers or has been partway through its sequence for 250 milliseconds. People who already know a shortcut press it faster than that, so hints stay out of their way. Someone who pauses to remember the next key sees what they can press.

Change the wait with `delay`, where `0` shows hints at once. The app-wide hint mode can also turn hints off or show them all the time, which helps people who cannot hold a key down. See the Hotkey Hints guide for your framework, such as [React](./hotkeys-docs-framework-react-guides-hotkey-hints-md-abc64c12.md#source-hotkeys-docs-framework-react-guides-hotkey-hints-md).

## Duplicate registrations warn in development

Registering two hotkeys with the same canonical binding, target, scope, and `eventType` logs a console warning in development and runs both callbacks. Because canonical matching resolves `Mod`, registering both `Mod+S` and `Meta+S` on macOS triggers a warning.

Set `conflictBehavior` to `'error'` to throw instead, or `'allow'` to keep both silently. Development warnings check `process.env.NODE_ENV`, so bundlers strip them in production. If you load the library without a bundler where no `process` global exists, use `validateHotkey` or `assertValidHotkey` to validate strings, or set `conflictBehavior: 'error'`.

## Defaults for other features

The remaining helpers also ship with opinionated defaults, covered in full in your framework's dedicated guides:

- **Recording:** Captures portable hotkey strings (`Mod+S`, `?`, `Mod+1`) with physical-code fallbacks where browsers differ across platforms. Registered hotkeys pause while recording, and `Escape`, `Tab`, `Shift+Tab`, or window blur cancel so keyboard users are never trapped.
- **Held keys:** Clears held state on window blur, tab switch, native context menu, and macOS `Command` release so keys never stay stuck.
- **Display formatting:** Uses symbols on macOS (`⇧ ⌘ S`) and text names on Windows and Linux (`Ctrl+Shift+S`), and adapts physical bindings to the user's keyboard layout where the browser exposes it.
- **Character-key accessibility:** Single-key shortcuts like `K` or `['G', 'G']` need a user setting to turn them off, remap them, or scope them to a focused element under WCAG 2.1.4. See your framework's Accessibility guide.

## Changing the defaults

Every option can be set on an individual registration. To change defaults across your whole app or a subtree, configure your framework adapter:

<!-- ::start:framework -->

# React

Pass `defaultOptions` to `HotkeysProvider`. See [Options and shared defaults](./hotkeys-docs-framework-react-guides-hotkeys-md-88956014.md#source-hotkeys-docs-framework-react-guides-hotkeys-md).

# Preact

Pass `defaultOptions` to `HotkeysProvider`. See [Options and shared defaults](./hotkeys-docs-framework-preact-guides-hotkeys-md-c4606a30.md#source-hotkeys-docs-framework-preact-guides-hotkeys-md).

# Solid

Pass `defaultOptions` to `HotkeysProvider`. See [Options and shared defaults](./hotkeys-docs-framework-solid-guides-hotkeys-md-56136a55.md#source-hotkeys-docs-framework-solid-guides-hotkeys-md).

# Angular

Pass `defaultOptions` to `provideHotkeys`. See [Options and shared defaults](./hotkeys-docs-framework-angular-guides-hotkeys-md-defb12a7.md#source-hotkeys-docs-framework-angular-guides-hotkeys-md).

# Vue

Pass `default-options` to `HotkeysProvider`. See [Options and shared defaults](./hotkeys-docs-framework-vue-guides-hotkeys-md-8a8ae11c.md#source-hotkeys-docs-framework-vue-guides-hotkeys-md).

# Svelte

Pass `defaultOptions` to `HotkeysProvider`. See [Options and shared defaults](./hotkeys-docs-framework-svelte-guides-hotkeys-md-cb786a5b.md#source-hotkeys-docs-framework-svelte-guides-hotkeys-md).

# Lit

Lit has no shared defaults. Pass options to each hotkey, and share an options object between hotkeys that need the same ones. See [Share options across hotkeys](./hotkeys-docs-framework-lit-guides-hotkeys-md-44cc9637.md#source-hotkeys-docs-framework-lit-guides-hotkeys-md).

# Alpine

Pass default options to `createHotkeysScope`. See [Options and shared defaults](./hotkeys-docs-framework-alpine-guides-hotkeys-md-baac02c3.md#source-hotkeys-docs-framework-alpine-guides-hotkeys-md).

# Ember

Pass default options to `createHotkeysScope`. See [Options and shared defaults](./hotkeys-docs-framework-ember-guides-hotkeys-md-0dc069c5.md#source-hotkeys-docs-framework-ember-guides-hotkeys-md).

# Octane

Pass `defaultOptions` to `HotkeysProvider`. See [Options and shared defaults](./hotkeys-docs-framework-octane-guides-hotkeys-md-b84cce4e.md#source-hotkeys-docs-framework-octane-guides-hotkeys-md).

# Vanilla

The core package has no shared defaults. Pass options to each hotkey, and share an options object between hotkeys that need the same ones. See [Share options across hotkeys](./hotkeys-docs-framework-vanilla-guides-hotkeys-md-5fdad949.md#source-hotkeys-docs-framework-vanilla-guides-hotkeys-md).

<!-- ::end:framework -->
