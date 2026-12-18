#!/usr/bin/env node
// Keeps one GitHub issue open while scheduled refreshes fail or publish a
// degraded catalog, reminds weekly while nothing changes, and closes the issue
// once a refresh is fully healthy again.
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

import { healthLines } from './refresh.mjs'

export const issueTitle = 'Skill refresh needs attention'
const reminderDays = 7
const markerPattern = /<!-- refresh-health: ([a-f0-9]{64}) reminded: (\d{4}-\d{2}-\d{2}) -->/

export function problemsFor(jobStatus, report) {
  if (jobStatus === 'cancelled') return ['Refresh was cancelled or timed out before it finished; see the run log.']
  if (jobStatus !== 'success') return [`Refresh failed${report?.error ? `: ${report.error}` : '; see the run log.'}`]
  return report ? healthLines(report) : ['Refresh succeeded but reported no health information.']
}

function daysBetween(from, to) {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000)
}

export function planHealthAction({ jobStatus, report, openIssue, runUrl, today }) {
  if (jobStatus === 'skipped') return { action: 'none' }
  const problems = problemsFor(jobStatus, report)
  if (!problems.length) {
    return openIssue ? { action: 'close', comment: `Resolved: the latest refresh is healthy. ${runUrl}` } : { action: 'none' }
  }
  const fingerprint = createHash('sha256').update(problems.join('\n')).digest('hex')
  const previous = markerPattern.exec(openIssue?.body || '')
  let comment
  let reminded = previous?.[2] ?? today
  if (openIssue && previous?.[1] !== fingerprint) {
    comment = `The problems changed in ${runUrl}.`
    reminded = today
  } else if (openIssue && daysBetween(reminded, today) >= reminderDays) {
    comment = `Still unresolved as of ${today}. ${runUrl}`
    reminded = today
  }
  const body = [
    'The scheduled skill refresh needs a maintainer. Everything not listed here keeps',
    'refreshing; a product that "kept its previous release" stays frozen until fixed.',
    '',
    ...problems.map((line) => `- ${line.replace(/\r?\n/g, ' ')}`),
    '',
    `Latest run: ${runUrl}`,
    '',
    `<!-- refresh-health: ${fingerprint} reminded: ${reminded} -->`,
  ].join('\n')
  if (!openIssue) return { action: 'create', body }
  return { action: 'update', body, comment }
}

function gh(args, input) {
  return execFileSync('gh', args, { input, encoding: 'utf8', stdio: [input === undefined ? 'ignore' : 'pipe', 'pipe', 'inherit'] })
}

async function readReport() {
  const shared = process.env.REFRESH_REPORT?.trim()
  if (shared) return JSON.parse(shared)
  try {
    return JSON.parse(await readFile(resolve('.tanstack-refresh/report.json'), 'utf8'))
  } catch (error) {
    if (error.code === 'ENOENT') return null
    throw error
  }
}

async function main() {
  const report = await readReport()
  const open = JSON.parse(gh(['issue', 'list', '--state', 'open', '--author', 'app/github-actions', '--search', `in:title "${issueTitle}"`, '--json', 'number,title,body']))
    .find((issue) => issue.title === issueTitle)
  const plan = planHealthAction({
    jobStatus: process.env.JOB_STATUS,
    report,
    openIssue: open,
    runUrl: process.env.RUN_URL || '',
    today: new Date().toISOString().slice(0, 10),
  })
  if (plan.action === 'create') gh(['issue', 'create', '--title', issueTitle, '--body-file', '-'], plan.body)
  if (plan.action === 'update') {
    gh(['issue', 'edit', String(open.number), '--body-file', '-'], plan.body)
    if (plan.comment) gh(['issue', 'comment', String(open.number), '--body-file', '-'], plan.comment)
  }
  if (plan.action === 'close') gh(['issue', 'close', String(open.number), '--comment', plan.comment])
  console.log(`Refresh health: ${plan.action}`)
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch((error) => { console.error(`ERROR: ${error.message}`); process.exitCode = 1 })
}
