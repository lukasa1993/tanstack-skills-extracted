# Devtools — Features

[Guide and prerequisites](./hotkeys-docs-devtools-md-3036b65e.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Features

Use the Hotkeys panel to:

- Inspect every registered chord and sequence along with its options, target, event type, conflict behavior, and status (`active`, `suspended`, `disabled`)
- See why a hotkey is suspended: another scope is exclusive, nothing has activated its scope, or `suspendCharacterKeys` is on
- Watch multi-step sequence progress live as keys are pressed
- View declared [app hotkeys](./hotkeys-docs-overview-md-64fd9600.md#source-hotkeys-docs-overview-md) before their components mount, including custom user overrides
- Find app hotkeys that collide on any platform, including collisions that custom hotkeys create
- Inspect platform-specific bindings and alternate hotkeys on each registration
- Monitor held keys and lock key states (Caps Lock, Num Lock, and Scroll Lock) in real time
- Trigger hotkey callbacks directly from the panel without pressing physical keys
