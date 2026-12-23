# Transforms — Overview

[Guide and prerequisites](./charts-docs-reference-transforms-md-6acdd0ab.md) · Release-matched documentation · `@tanstack/charts@1.6.1`.

Transforms are ordinary functions: source rows in, typed derived data out.
They do not rewrite mark options or own framework reactivity. They retain
no state or cached results across calls.
