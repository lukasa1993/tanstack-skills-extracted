import assert from 'node:assert/strict'
import test from 'node:test'

import {
  categoryGroups,
  expectedCatalogIds,
  expectedProductSkills,
  inspectCatalogIds,
} from './catalog-config.mjs'

test('catalog ids are unique', () => {
  assert.equal(new Set(expectedCatalogIds).size, expectedCatalogIds.length)
})

test('public groups contain every catalog product exactly once', () => {
  const groupedIds = categoryGroups.flatMap(([, ids]) => ids)
  assert.equal(new Set(groupedIds).size, groupedIds.length)
  assert.deepEqual([...groupedIds].sort(), [...expectedCatalogIds].sort())
})

test('public skill names are derived from grouped product ids', () => {
  assert.deepEqual(
    expectedProductSkills,
    categoryGroups.flatMap(([, ids]) => ids.map((id) => `tanstack-${id}`)),
  )
})

test('catalog reorderings and additions preserve supported products', () => {
  const libraries = [...expectedCatalogIds].reverse().map((id) => ({ id }))
  assert.deepEqual(inspectCatalogIds([...libraries, { id: 'new-library' }]), { ids: [...expectedCatalogIds], additional: ['new-library'] })
})

test('missing and duplicate upstream catalog identities remain failures', () => {
  const libraries = expectedCatalogIds.map((id) => ({ id }))
  assert.throws(() => inspectCatalogIds(libraries.slice(1)), /missing required/)
  assert.throws(() => inspectCatalogIds([...libraries, libraries[0]]), /duplicate/)
})

test('tolerant inspection reports per-product catalog problems instead of failing', () => {
  const libraries = expectedCatalogIds.map((id) => ({ id }))
  const { additional, problems } = inspectCatalogIds(
    [...libraries.slice(1), libraries[2], { id: 'Bad Id' }, { id: 'oracles' }],
    { tolerant: true },
  )
  assert.deepEqual(additional, ['oracles'])
  assert.deepEqual([...problems.keys()].sort(), [expectedCatalogIds[0], expectedCatalogIds[2]].sort())
})
