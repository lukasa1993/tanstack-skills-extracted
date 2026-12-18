export const additionalGuidanceTheme = Object.freeze({
  key: 'additional-guidance',
  title: 'Additional official guidance',
  description: 'New official guidance that has not yet been assigned to a specialized topic.',
  match: () => false,
})

export function packageSkillName(packageName) {
  return packageName?.replace(/^@tanstack\//, 'tanstack-') || ''
}

export function withDocumentedFrameworkThemes(spec, sources) {
  const frameworks = [...new Set(sources.flatMap((source) => source.frameworks || []))].sort()
  const additions = frameworks
    .filter((framework) => framework !== 'vanilla' && !spec.themes.some((entry) =>
      entry.key === `framework-${framework}` || entry.key.startsWith(`framework-${framework}-`)))
    .map((framework) => ({
      key: `framework-${framework}`,
      title: `${framework} adapter`,
      description: `${framework}-specific setup and behavior from official release documentation.`,
      match: (_name, source) => (source.frameworks || []).includes(framework),
    }))
  // New adapter routes must precede broad catch-all topics such as other-guides.
  return { ...spec, themes: [...additions, ...spec.themes] }
}

function nameTokens(name) {
  return String(name || '')
    .replace(/^@tanstack\//i, '')
    .replace(/^tanstack(?:[\s-]+)?/i, '')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
}

function productHintIds(productSpecs, libraryName) {
  const tokenSet = new Set(nameTokens(libraryName))
  return new Set(productSpecs.map((spec) => spec.id).filter((id) => tokenSet.has(id)))
}

function authoritativeProducts(productSpecs, source, docPackageOwners) {
  const packageName = source.packageName || ''
  const packageNameAsSkill = packageSkillName(packageName)
  const documentedOwner = docPackageOwners.get(packageName)
  return productSpecs.filter(
    (spec) =>
      spec.atomicMatch(source.name) ||
      spec.atomicMatch(packageNameAsSkill) ||
      documentedOwner === spec.id,
  )
}

// A product that the upstream catalog lists but this repository has not curated
// yet should not block refreshes of every configured product. Hold its skills
// back only when no configured product has any claim on them, so a configured
// product that loses its route still fails closed.
export function awaitingConfigurationProduct(productSpecs, source, awaitingIds = [], docPackageOwners = new Map()) {
  if (!awaitingIds.length) return null
  if (authoritativeProducts(productSpecs, source, docPackageOwners).length) return null
  if (productHintIds(productSpecs, source.libraryName).size) return null
  const tokens = new Set([...nameTokens(source.packageName), ...nameTokens(source.libraryName)])
  const matches = awaitingIds.filter((id) => tokens.has(id))
  return matches.length === 1 ? matches[0] : null
}

export function resolveProduct(productSpecs, source, docPackageOwners = new Map()) {
  // Names and documentation ownership are authoritative. Library metadata is
  // only a fallback because adapter names can mention multiple products.
  const authoritativeMatches = authoritativeProducts(productSpecs, source, docPackageOwners)
  if (authoritativeMatches.length === 1) return authoritativeMatches[0]
  if (authoritativeMatches.length > 1) {
    throw new Error(
      `${source.id || source.name} must match exactly one product, matched: ${authoritativeMatches.map((spec) => spec.id).join(', ')}`,
    )
  }

  const hintedIds = productHintIds(productSpecs, source.libraryName)
  const matches = productSpecs.filter((spec) => hintedIds.has(spec.id))
  if (matches.length !== 1) {
    throw new Error(
      `${source.id || source.name} must match exactly one product, matched: ${matches.map((spec) => spec.id).join(', ') || 'none'}`,
    )
  }
  return matches[0]
}

export function selectTheme(spec, source, onFallback = () => {}) {
  const candidates = spec.themes.filter((entry) => entry.match(source.name, source))
  if (source.supplemental && candidates.length > 1) {
    throw new Error(`${source.id} matches multiple supplemental themes in ${spec.id}`)
  }
  if (!candidates.length) {
    onFallback(additionalGuidanceTheme)
    return additionalGuidanceTheme
  }
  return candidates[0]
}

export function createThemeBuckets(spec) {
  if (spec.themes.some((entry) => entry.key === additionalGuidanceTheme.key)) {
    throw new Error(`${spec.id} uses reserved theme key: ${additionalGuidanceTheme.key}`)
  }
  return new Map(
    [...spec.themes, additionalGuidanceTheme].map((entry) => [entry.key, { ...entry, sources: [] }]),
  )
}
