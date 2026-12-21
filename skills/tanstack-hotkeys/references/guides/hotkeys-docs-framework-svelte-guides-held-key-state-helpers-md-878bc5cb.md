# Held Key State Helpers

<a id="source-hotkeys-docs-framework-svelte-guides-held-key-state-helpers-md"></a>

Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

[Topic index](../framework-svelte.md) · [Source provenance](../SOURCES.md)

Held-key helpers let your UI react while the user holds keys down, such as swapping a button from "Move to trash" to "Delete permanently" while `Shift` is held, or rendering a live key display. To reveal shortcut badges while holding a modifier, see [Hotkey Hints](./hotkeys-docs-framework-svelte-guides-hotkey-hints-md-3d366fbe.md#source-hotkeys-docs-framework-svelte-guides-hotkey-hints-md).

Each helper returns an object with a reactive getter (`keys`, `held`, or `codes`). Read the property where you need the value rather than destructuring it once.

## Show all held keys

`getHeldKeys().keys` returns every currently held key in press order (for example, `['Control', 'Shift', 'A']`):

```svelte
<script lang="ts">
  import { getHeldKeys } from '@tanstack/svelte-hotkeys'

  const heldKeys = getHeldKeys()
</script>

<div>
  {heldKeys.keys.length > 0
    ? `Held: ${heldKeys.keys.join(' + ')}`
    : 'No keys held'}
</div>
```

To format held keys with platform labels (`Shift` to `⇧` on macOS, `Escape` to `Esc`), wrap each raw key string as `{ key }` when passing it to `formatForDisplay`.

## React to a single key

When a component only cares about one key, call `getIsKeyHeld(key)` and read its reactive `held` boolean:

```svelte
<script lang="ts">
  import { getIsKeyHeld } from '@tanstack/svelte-hotkeys'

  let { file }: { file: File } = $props()
  const shift = getIsKeyHeld('Shift')
</script>

<div>
  <span>{file.name}</span>
  {#if shift.held}
    <button onclick={() => permanentlyDelete(file)}>Delete permanently</button>
  {:else}
    <button onclick={() => moveToTrash(file)}>Move to trash</button>
  {/if}
</div>
```

Letters match case-insensitively (`'a'` and `'A'` are identical), while named keys are case-sensitive (`'Shift'`, `'Escape'`).

## Distinguish left and right modifiers

`getHeldKeyCodesMap().codes` maps each held key name to its physical `event.code`, letting you tell `ShiftLeft` apart from `ShiftRight`:

```svelte
<script lang="ts">
  import { getHeldKeyCodesMap } from '@tanstack/svelte-hotkeys'

  const heldCodes = getHeldKeyCodesMap() // e.g. codes: { Shift: 'ShiftLeft', Control: 'ControlRight' }
</script>

{#if heldCodes.codes.Shift === 'ShiftRight'}
  <p>Right Shift is held</p>
{/if}
```

## Read held keys without subscribing to updates

Inside click or canvas handlers where you only need to check key state at the moment of the event, read the shared tracker from `getKeyStateTracker()`:

```svelte
<script lang="ts">
  import { getKeyStateTracker } from '@tanstack/svelte-hotkeys'

  const tracker = getKeyStateTracker()

  function onClick() {
    if (tracker.isKeyHeld('Space')) startPanning()
    else if (tracker.isAnyKeyHeld(['Shift', 'Control'])) addToSelection()
    else select()
  }
</script>

<canvas onclick={onClick}></canvas>
```

Call `getKeyStateTracker()` in `<script>` so it starts listening before the user holds a key. The tracker also provides `getHeldKeys()` and `areAllKeysHeld(keys)`. Never destroy the shared tracker on unmount, because all held-key helpers share the same instance. For simple modifier checks in mouse or wheel events, the native event's `shiftKey`, `altKey`, `metaKey`, and `ctrlKey` properties are already available.

## Automatic stuck-key protection

Browsers frequently drop `keyup` events when focus leaves the page or when OS shortcuts run. TanStack Hotkeys guards against stuck held keys automatically:

- **Focus loss and context menus:** switching apps (`Command+Tab`) or hiding the tab clears held state. Opening a native context menu releases every held key except modifiers that are still down. Custom context menus that call `preventDefault()` on `contextmenu` keep held state intact.
- **macOS `Command` release:** releasing `Command` on macOS clears other held keys, because macOS swallows `keyup` events for keys released while `Command` is down.
- **Swallowed modifier keyups:** OS shortcuts that steal a `keyup` without blurring the window (such as macOS `Cmd+Shift+4` screenshots) resync on the next keyboard or mouse event.

## Need Caps Lock or Num Lock?

Lock keys toggle on and off rather than staying physically held, so `getIsKeyHeld('CapsLock').held` is only `true` while the key is pressed down. To check whether Caps Lock, Num Lock, or Scroll Lock is active, see [Lock Keys](./hotkeys-docs-framework-svelte-guides-key-lock-state-md-5dde03c4.md#source-hotkeys-docs-framework-svelte-guides-key-lock-state-md).

See the [get-held-keys example](https://github.com/TanStack/hotkeys/tree/406dba96f729d0d8b4f022aa90de7b707228425c/examples/svelte/get-held-keys) and [get-is-key-held example](https://github.com/TanStack/hotkeys/tree/406dba96f729d0d8b4f022aa90de7b707228425c/examples/svelte/get-is-key-held).
