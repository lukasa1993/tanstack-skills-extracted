# Hotkeys — Enable and disable hotkeys

[Guide and prerequisites](./hotkeys-docs-framework-vue-guides-hotkeys-md-8a8ae11c.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Enable and disable hotkeys

When a shortcut belongs to conditional UI like a dialog, call the composable inside that component so mounting and unmounting handle registration automatically. Hotkeys register when the component mounts, so a page that `<Suspense>` is still loading doesn't answer keys. Components cached by `<KeepAlive>` also unregister while deactivated and re-register when activated again.

When the component stays mounted and the shortcut depends on reactive state, pass `enabled` as a ref or getter:

```ts
useHotkey('Mod+S', () => save(), { enabled: hasUnsavedChanges })
useHotkey('Mod+S', () => save(), { enabled: () => !props.readOnly })
```

Toggling `enabled` keeps the hotkey registered and visible in devtools without tearing down listeners. In Vue, an `enabled` getter is tracked reactively inside a watcher (just like other reactive options), so mirror any external imperative state (such as a third-party editor instance) into a `ref` or `shallowRef`.

### Blocking browser defaults while disabled

While a hotkey is disabled or its scope is suspended, it hands the key back to the browser by default, so pressing `Mod+S` opens the browser's Save Page dialog. Set `preventDefault: 'always'` to keep blocking the browser action even while disabled:

```ts
useHotkey('Mod+S', () => save(), {
  enabled: hasUnsavedChanges,
  preventDefault: 'always',
})
```

Avoid `'always'` on clipboard/editing chords (`Mod+C`, `Mod+Z`), single-key accessibility shortcuts, and `Tab`. See [Hotkeys that cannot fire leave the key alone](./hotkeys-docs-guides-inputs-and-browser-defaults-md-3a8c8c9b.md#source-hotkeys-docs-guides-inputs-and-browser-defaults-md).

> [!NOTE]
> To toggle a group of shortcuts together, use [scopes](./hotkeys-docs-framework-vue-guides-hotkeys-provider-and-scopes-md-4da595cd.md#source-hotkeys-docs-framework-vue-guides-hotkeys-provider-and-scopes-md) instead of threading `enabled` through every composable. For single-key shortcuts like `K`, remember WCAG 2.1.4 requires a way to disable or remap them (see [Accessibility](./hotkeys-docs-framework-vue-guides-accessibility-md-1f6185d7.md#source-hotkeys-docs-framework-vue-guides-accessibility-md)).
