import assert from 'node:assert/strict'
import test from 'node:test'

import { planHealthAction } from './report-refresh-health.mjs'

const healthy = { status: 'applied', degraded: [], unrouted: [], held: [], skippedPackages: [] }
const degraded = { ...healthy, degraded: [{ id: 'form', name: 'tanstack-form', reason: 'broken generated link' }] }
const runUrl = 'https://github.com/example/actions/runs/1'
const today = '2026-12-08'
const plan = (input) => planHealthAction({ runUrl, today, ...input })

test('a healthy refresh opens nothing and closes an open alert', () => {
  assert.deepEqual(plan({ jobStatus: 'success', report: healthy }), { action: 'none' })
  const closing = plan({ jobStatus: 'success', report: healthy, openIssue: { number: 7, body: '' } })
  assert.equal(closing.action, 'close')
  assert.match(closing.comment, /runs\/1/)
})

test('a degraded but successful refresh still raises an alert', () => {
  const created = plan({ jobStatus: 'success', report: degraded })
  assert.equal(created.action, 'create')
  assert.match(created.body, /tanstack-form kept its previous release: broken generated link/)
})

test('failed, timed-out, and cancelled refreshes raise an alert even without a report', () => {
  assert.match(plan({ jobStatus: 'failure', report: null }).body, /Refresh failed; see the run log/)
  assert.match(plan({ jobStatus: 'cancelled', report: null }).body, /cancelled or timed out/)
  assert.deepEqual(plan({ jobStatus: 'skipped', report: null }), { action: 'none' })
})

test('held-back skills and skipped packages are reported with their own reasons', () => {
  const report = { ...healthy,
    held: [{ name: 'tanstack-oracles-design', reason: 'upstream product oracles awaits configuration' }],
    skippedPackages: [{ packageName: '@tanstack/broken', version: '2.0.0', reason: 'invalid license' }] }
  const { body } = plan({ jobStatus: 'success', report })
  assert.match(body, /upstream product oracles awaits configuration; held back tanstack-oracles-design/)
  assert.match(body, /package @tanstack\/broken@2.0.0 was skipped: invalid license/)
})

test('run-specific paths do not make an unchanged problem look new', () => {
  const at = (run) => ({ ...healthy, degraded: [{ name: 'tanstack-table',
    reason: `broken generated link: /home/runner/w/.tanstack-refresh/${run}/candidate/.tanstack-product-build.tmp-1/skills/tanstack-table/a.md -> b.md` }] })
  const first = plan({ jobStatus: 'success', report: at('run-aaa') })
  assert.match(first.body, /broken generated link: skills\/tanstack-table\/a.md -> b.md/)
  const again = plan({ jobStatus: 'success', report: at('run-bbb'), openIssue: { number: 7, body: first.body } })
  assert.equal(again.comment, undefined)
})

test('unchanged problems comment only on change and then weekly', () => {
  const first = plan({ jobStatus: 'success', report: degraded })
  const nextDay = plan({ jobStatus: 'success', report: degraded, openIssue: { number: 7, body: first.body }, today: '2026-12-09' })
  assert.equal(nextDay.action, 'update')
  assert.equal(nextDay.comment, undefined)
  const nextWeek = plan({ jobStatus: 'success', report: degraded, openIssue: { number: 7, body: nextDay.body }, today: '2026-12-15' })
  assert.match(nextWeek.comment, /Still unresolved as of 2026-12-15/)
  assert.match(nextWeek.body, /reminded: 2026-12-15/)
  const changed = plan({ jobStatus: 'failure', report: { error: 'push rejected' }, openIssue: { number: 7, body: first.body } })
  assert.match(changed.comment, /problems changed/)
})
