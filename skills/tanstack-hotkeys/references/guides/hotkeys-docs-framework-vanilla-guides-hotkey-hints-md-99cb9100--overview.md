# Hotkey Hints — Overview

[Guide and prerequisites](./hotkeys-docs-framework-vanilla-guides-hotkey-hints-md-99cb9100.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

Showing `<kbd>` badges on every button can clutter a toolbar. A hint keeps buttons clean by default and reveals each shortcut badge only while the user holds one of its modifier keys or is partway through its sequence.

The hint store from `getHotkeyHintStore()` tracks the hint mode, the held keys, and the sequences in progress. It does not register shortcuts, so register them with `getHotkeyManager().register` as usual.
