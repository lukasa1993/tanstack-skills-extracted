# Hotkey Hints — Check held modifiers on their own

[Guide and prerequisites](./hotkeys-docs-framework-vanilla-guides-hotkey-hints-md-99cb9100.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Check held modifiers on their own

Where you redraw on your own schedule (such as a canvas draw loop), skip the hint store and its delay. Combine `matchesHeldModifiers` with `getKeyStateTracker()` and `getHotkeyManager().hasActiveRegistration()`:

```ts
import {
  getHotkeyManager,
  getKeyStateTracker,
  matchesHeldModifiers,
} from '@tanstack/hotkeys'

const tracker = getKeyStateTracker()

const showHint =
  matchesHeldModifiers('Mod+S', tracker.getHeldKeys()) &&
  getHotkeyManager().hasActiveRegistration('Mod+S')
```

See [Held Keys](./hotkeys-docs-framework-vanilla-guides-held-key-state-helpers-md-70730f37.md#source-hotkeys-docs-framework-vanilla-guides-held-key-state-helpers-md) for more on `getKeyStateTracker`.
