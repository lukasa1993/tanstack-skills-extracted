export const expectedCatalogIds = Object.freeze([
  'start',
  'router',
  'query',
  'table',
  'charts',
  'form',
  'db',
  'ai',
  'intent',
  'virtual',
  'pacer',
  'hotkeys',
  'markdown',
  'highlight',
  'store',
  'config',
  'devtools',
  'cli',
])

export const categoryGroups = Object.freeze([
  Object.freeze(['Framework', Object.freeze(['start', 'router'])]),
  Object.freeze(['Data and state', Object.freeze(['query', 'db', 'store', 'ai'])]),
  Object.freeze(['UI and UX', Object.freeze(['table', 'charts', 'form', 'hotkeys', 'markdown', 'highlight'])]),
  Object.freeze(['Performance', Object.freeze(['virtual', 'pacer'])]),
  Object.freeze(['Tooling', Object.freeze(['devtools', 'config', 'cli', 'intent'])]),
])

export const expectedProductSkills = Object.freeze(
  categoryGroups.flatMap(([, ids]) => ids.map((id) => `tanstack-${id}`)),
)

// The upstream catalog is a set of identities, not a versioned ordering contract.
// Tolerant inspection reports per-product problems instead of throwing, so one
// product's catalog change only defers that product.
export function inspectCatalogIds(libraries, { tolerant = false } = {}) {
  if (!Array.isArray(libraries)) throw new Error('Public catalog has no libraries array')
  const ids = libraries.map((library) => library?.id)
  const valid = (id) => typeof id === 'string' && /^[a-z][a-z0-9-]*$/.test(id)
  const counts = new Map()
  for (const id of ids.filter(valid)) counts.set(id, (counts.get(id) || 0) + 1)
  const problems = new Map()
  if (ids.some((id) => !valid(id)) || [...counts.values()].some((count) => count > 1)) {
    if (!tolerant) throw new Error('Public catalog contains invalid or duplicate library identities')
    for (const id of expectedCatalogIds) {
      if (counts.get(id) > 1) problems.set(id, `public catalog lists ${id} more than once`)
    }
  }
  const missing = expectedCatalogIds.filter((id) => !counts.has(id))
  if (missing.length && !tolerant) throw new Error(`Public catalog is missing required products: ${missing.join(', ')}`)
  for (const id of missing) problems.set(id, `public catalog no longer lists ${id}`)
  const additional = [...counts.keys()].filter((id) => !expectedCatalogIds.includes(id)).sort()
  return tolerant ? { ids: [...expectedCatalogIds], additional, problems } : { ids: [...expectedCatalogIds], additional }
}
