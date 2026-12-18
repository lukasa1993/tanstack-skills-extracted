# Ai Sandbox — Events

[Guide and prerequisites](./tanstack-ai-sandbox-c1c16d85.md) · Published skill · `@tanstack/ai-sandbox@1.7.3`.

## Events

- `claude-code.session-id` (CUSTOM) — resumable session id → pass back via
  `modelOptions.sessionId`.
- `claude-code.synthetic-message` (CUSTOM): `{ content }`, a message
  Claude Code added itself, such as a loaded Skill's body, which comes after
  the Skill call's result. It names no tool call. It reaches the client as
  tool results do; a run with `durability` must not drop it, or a takeover
  diverges.
- `file.changed` (CUSTOM) — `{ path, diff }` working-tree diff after the run.
- `sandbox.file` (CUSTOM) — `{ type, path, timestamp }` per file create/change/
  delete, emitted automatically when a sandbox is active.
