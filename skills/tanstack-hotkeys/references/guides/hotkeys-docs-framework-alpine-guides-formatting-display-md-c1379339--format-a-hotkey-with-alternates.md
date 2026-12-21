# Formatting Display — Format a hotkey with alternates

[Guide and prerequisites](./hotkeys-docs-framework-alpine-guides-formatting-display-md-c1379339.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Format a hotkey with alternates

A [hotkey object with alternates](./hotkeys-docs-framework-alpine-guides-hotkeys-md-baac02c3.md#source-hotkeys-docs-framework-alpine-guides-hotkeys-md) formats as its primary binding for the current platform (or the first alternate if the platform has no primary). Pass `alternatesSeparator` to display every binding:

```ts
import { hotkey } from '@tanstack/alpine-hotkeys'

const search = hotkey({ default: 'Mod+K', alternates: ['/', ['G', 'S']] })

formatForDisplay(search, { platform: 'windows' }) // 'Ctrl+K'
formatForDisplay(search, { platform: 'windows', alternatesSeparator: ' or ' })
// 'Ctrl+K or / or G S'
```

With `parts: true`, the formatter returns keycaps for the primary binding only. To render separate keycap badges for each alternate, format the array returned by `resolveHotkeyAlternates(hotkey, platform)`.
