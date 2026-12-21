# Hotkey Hints — How hints decide when to appear

[Guide and prerequisites](./hotkeys-docs-framework-vanilla-guides-hotkey-hints-md-99cb9100.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## How hints decide when to appear

By default, a hint shows for either of these reasons:

- **The user holds one of its modifiers.** For `'Alt+Shift+[KeyK]'`, holding `Alt`, `Shift`, or both shows the hint. Holding an extra modifier, such as `Control+Alt`, hides it.
- **The user has started its sequence.** After `G`, the hint for `['G', 'I']` shows until the sequence completes, another key resets it, or its [`timeout`](./hotkeys-docs-framework-vanilla-guides-sequences-md-bde749c8.md#source-hotkeys-docs-framework-vanilla-guides-sequences-md) passes. No modifier needs to be held.

Pass `{ exact: true }` when you want a held modifier to show the hint only when _every_ required modifier is held at once:

```ts
isHintVisible('Alt+Shift+[KeyK]', hints.state, { exact: true }) // Requires Alt AND Shift
```

These rules keep hints accurate to what can fire:

- **Only registered hotkeys that can fire show hints.** The hotkey needs at least one enabled registration in an active [scope](./hotkeys-docs-framework-vanilla-guides-hotkey-manager-md-1c78512d.md#source-hotkeys-docs-framework-vanilla-guides-hotkey-manager-md). For element-targeted hotkeys, focus must also be inside that element. The hint store publishes a new state when focus moves into or out of a target, so `update` runs again.
- **Single keys show no hint.** Hotkeys without a modifier, such as `Escape`, show one only in the [modes that always show hints](./hotkeys-docs-framework-vanilla-guides-hotkey-hints-md-99cb9100.md#always-show-hints-or-turn-them-off). `AltGr` never shows hints, because it types characters.
- **Text fields don't hide hints.** While focus is in an input, hints still show for hotkeys that don't fire there, such as `K`.
- **A sequence that starts with a modifier shows for both reasons.** The hint for `['Mod+K', 'Mod+C']` shows while `Mod` is held, and again after `Mod+K`.
- **Labels and keys use the same platform.** If a hotkey sets `platform`, pass the same `platform` in the hint options and to `formatForDisplay`.

An `enabled` getter that changes its result does not notify subscribers. If a hint depends on one, call `update()` yourself after the state it reads changes.

### Change the delay

Hints wait 250 milliseconds before they show, so a shortcut the user already knows doesn't flash hints across the page. Pressing another key during that time, such as the `S` in `Mod+S`, keeps hints hidden until every modifier is released. Once hints are visible, they follow the held keys without waiting again.

Pass a delay in milliseconds to `getHotkeyHintStore`, or `0` to show hints at once:

```ts
const hints = getHotkeyHintStore(0)
```

Every call with the same delay returns the same store, so hints with the same delay show together. A sequence waits once, after its first step. With the default `timeout` of 1000 milliseconds, the hint for `['G', 'I']` is visible for the last 750. Raise the sequence's `timeout` to give people longer to read it. If `timeout` is shorter than the delay, the hint never shows.
