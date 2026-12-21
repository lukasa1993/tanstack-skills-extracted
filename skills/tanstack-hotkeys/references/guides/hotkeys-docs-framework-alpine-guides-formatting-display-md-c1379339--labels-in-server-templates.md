# Formatting Display — Labels in server templates

[Guide and prerequisites](./hotkeys-docs-framework-alpine-guides-formatting-display-md-c1379339.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Labels in server templates

Alpine runs only in the browser, so labels from `createFormatForDisplay()` use the platform detected there. If server templates (such as Laravel Blade or Rails views) also print shortcut labels, either let Alpine render them with `x-text`, or derive `platform` from the request's `User-Agent` header using the same rules as `detectPlatform` (`'mac'` if it contains `mac`, `'windows'` if it contains `win`, and `'linux'` otherwise, case-insensitively).
