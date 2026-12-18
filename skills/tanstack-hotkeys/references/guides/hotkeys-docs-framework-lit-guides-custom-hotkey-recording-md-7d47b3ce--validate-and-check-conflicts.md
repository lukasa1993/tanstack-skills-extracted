# Custom Hotkey Recording — Validate and check conflicts

[Guide and prerequisites](./hotkeys-docs-framework-lit-guides-custom-hotkey-recording-md-7d47b3ce.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Validate and check conflicts

### Custom validation

Return `true` from `validate` to accept a recording, or `false` or an error message string to reject it:

```ts
private recorder = new HotkeyRecorderController(this, {
  validate: (_hotkey, { parsedChord }) =>
    parsedChord.modifiers.length > 0 || 'Include a modifier.',
  onReject: ({ message }) => {
    this.error = message ?? 'Try another shortcut.'
  },
  onRecord: (hotkey) => this.saveHotkey(hotkey),
})
```

With `maxSteps: Infinity`, check `context.kind` before reading `parsedChord` or `parsedSequence` (both `validate` and `onRecord` receive the same `context`):

```ts
private recorder = new HotkeyRecorderController(this, {
  maxSteps: Infinity,
  validate: (_hotkey, context) =>
    context.kind === 'sequence' ||
    context.parsedChord.modifiers.length > 0 ||
    'A single chord needs a modifier.',
  onRecord: (hotkey) => this.saveHotkey(hotkey),
})
```

Rejected recordings keep the recorder active, and rejected sequences preserve their captured `steps` so users can edit with `Backspace`.

### Live conflict detection

Pass `detectConflicts: true` to reject shortcuts already registered on the page:

```ts
private recorder = new HotkeyRecorderController(this, {
  detectConflicts: true,
  onReject: ({ reason }) => {
    if (reason === 'conflict') this.error = 'That shortcut is already in use.'
  },
  onRecord: (hotkey) => this.saveHotkey(hotkey),
})
```

By default, `detectConflicts` checks every enabled `keydown` registration across all scopes, catching both exact matches and sequence prefix overlaps (`G` vs. `['G', 'H']`, while `['G', 'H']` and `['G', 'S']` coexist). It also compares underlying keypresses so `Shift+[Slash]` catches `?`. Pass an options object to scope the check:

```ts
detectConflicts: {
  excludeIds: [registration.id], // Ignore the registration being edited
  target: panelElement, // Check only overlapping targets (or pass scope: 'all' for every target)
  eventType: 'keyup',
  includeDisabled: true,
  exclude: (registration) => registration.options.scope === 'vim',
}
```

> [!NOTE]
> `detectConflicts` inspects only connected registrations. If you use [Custom (User) Hotkeys](./hotkeys-docs-framework-lit-guides-custom-hotkeys-md-572b350d.md#source-hotkeys-docs-framework-lit-guides-custom-hotkeys-md), call `findConflicts` inside `validate` so shortcuts on unmounted views are checked too.

`onReject` provides a machine-readable `reason` (along with optional `hotkey`, `conflicts`, and `message`) so you can render your own localized error text:

| `reason` | When it happens |
| --- | --- |
| `'conflict'` | Collides with an active registration (`conflicts` lists the matches) |
| `'validation'` | Rejected by your `validate` callback (`message` holds your return string) |
| `'whitespace'` | User pressed a whitespace character that cannot be recorded |
| `'missing-code'` | Key event lacked a physical `code` when needed |
| `'alt-graph'` | `AltGr` combination that typed no character (or any `AltGr` character under `recordBy: 'code'`) |

To run the same conflict check outside a recording, call `findHotkeyConflicts(hotkey, options)`.
