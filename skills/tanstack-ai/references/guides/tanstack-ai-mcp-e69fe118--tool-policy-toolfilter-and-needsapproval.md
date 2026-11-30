# Ai Mcp — Tool policy: `toolFilter` and `needsApproval`

[Guide and prerequisites](./tanstack-ai-mcp-e69fe118.md) · Published skill · `@tanstack/ai-mcp@1.3.3`.

## Tool policy: `toolFilter` and `needsApproval`

By default every server tool reaches the model and runs without approval.
Set a policy on the client. It applies in `tools()`, in `chat({ mcp })`, and
per server in `createMCPClients`. A `toolFilter` function and `needsApproval`
receive the raw MCP tool definition (native unprefixed `name`, `title`,
`annotations`).

```typescript
import { createMCPClient } from '@tanstack/ai-mcp'

const mcp = await createMCPClient({
  transport: { type: 'http', url: 'https://mcp.example.com/mcp' },
  // Hide tools from the model. Unannotated tools fail this check.
  toolFilter: (tool) => tool.annotations?.readOnlyHint === true,
  // Pause for approval before these tools run (auto-discovery only).
  needsApproval: (tool) => tool.annotations?.destructiveHint !== false,
})
```

`toolFilter` also takes a list of server tool names. The list is strict:

```typescript
import { createMCPClient } from '@tanstack/ai-mcp'

const mcp = await createMCPClient({
  transport: { type: 'http', url: 'https://mcp.example.com/mcp' },
  // Exactly these tools, in this order.
  toolFilter: ['search_issues', 'get_issue'],
})
```

- A name the server does not have, or a repeated name, throws
  `MCPToolFilterError` (`missing`, `repeated`, `available`).
- A listed task-required tool on a server without task support throws
  `MCPTaskRequiredToolError`.
- An empty list keeps no tools.

These rules apply to both `toolFilter` forms and to `needsApproval`:

- `toolFilter` also applies to `tools([defs])`: a hidden definition throws
  `MCPToolNotFoundError`. MCP Apps widget calls also honor it. It does not
  apply to `callTool()`.
- `needsApproval` does not change `tools([defs])`: each `toolDefinition` keeps
  its own `needsApproval`.
- In `useChat`, a gated MCP call with no same-name client tool arrives as
  `kind: 'server-tool-approval'` (`toolName: string`, `originalArgs: unknown`,
  `resolveInterrupt(approved)`). `inputSchema` is optional. When it is set, it
  holds the MCP tool's JSON Schema; render the args from it. A same-name client
  tool gives `tool-approval`, or `generic` when its schemas differ. The
  browser needs no tool definition. The chat route must forward `parentRunId`
  and `resume` to `chat()`.
- MCP Apps widget calls have no approval step, so the call handler refuses a
  tool that `needsApproval` marks (`{ ok: false, error: 'Tool needs approval: <name>' }`).
- Annotations are server-declared hints. For an untrusted server, use a
  `toolFilter` list of names instead.
