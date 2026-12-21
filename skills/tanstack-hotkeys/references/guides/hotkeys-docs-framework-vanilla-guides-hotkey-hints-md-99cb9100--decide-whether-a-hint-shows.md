# Hotkey Hints — Decide whether a hint shows

[Guide and prerequisites](./hotkeys-docs-framework-vanilla-guides-hotkey-hints-md-99cb9100.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Decide whether a hint shows

The store's state says what the user is doing. To decide whether one hotkey's hint shows, check that state against the hotkey and ask the manager whether the hotkey can fire. This function follows the same rules the framework adapters use:

```ts
// hints.ts
import {
  areHotkeysEqual,
  getHotkeyManager,
  matchesHeldModifiers,
  resolveHotkeys,
} from '@tanstack/hotkeys'
import type {
  AppHotkey,
  HotkeyHintOptions,
  HotkeyHintState,
  HotkeyRegistration,
  RegisterableHotkey,
} from '@tanstack/hotkeys'

export function isHintVisible(
  hotkey: RegisterableHotkey | null | undefined,
  state: HotkeyHintState,
  options: HotkeyHintOptions = {},
  appHotkey?: AppHotkey,
): boolean {
  // The hotkey the label shows, not one of its alternates
  const shown = resolveHotkeys(hotkey, options.platform)[0]
  if (!shown || state.mode === 'off') return false
  const manager = getHotkeyManager()
  const registrations = manager.registrations.state
  const isHinted = (registration: HotkeyRegistration | undefined) =>
    !!registration &&
    (!appHotkey || registration.options.appHotkeyId === appHotkey.id) &&
    areHotkeysEqual(registration.hotkey, shown, registration.options.platform)

  if (state.mode === 'all') return [...registrations.values()].some(isHinted)
  const sequenceStarted = state.startedSequences.some((id) =>
    isHinted(registrations.get(id)),
  )
  return (
    (state.mode === 'active' ||
      matchesHeldModifiers(shown, state.heldKeys, options) ||
      sequenceStarted) &&
    manager.hasActiveRegistration(shown, appHotkey)
  )
}
```
