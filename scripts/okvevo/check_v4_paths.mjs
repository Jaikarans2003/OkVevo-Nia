#!/usr/bin/env node
/**
 * OkVevo UI v4 path gate.
 *
 * Fails if any path changed since the followups tip (fb3f3d4049) is outside
 * the v4 allowlist, or if package.json / package-lock.json / .npmrc changed.
 *
 *   node scripts/okvevo/check_v4_paths.mjs
 *   node scripts/okvevo/check_v4_paths.mjs --base fb3f3d4049
 */
import { execFileSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '../..')
const DEFAULT_BASE = 'fb3f3d4049'

const FORBIDDEN_EXACT = new Set(['package.json', 'package-lock.json', '.npmrc'])

/** @param {string} rel */
function isAllowed(rel) {
  const n = rel.replace(/\\/g, '/')
  if (FORBIDDEN_EXACT.has(n) || FORBIDDEN_EXACT.has(path.basename(n))) {
    return false
  }
  if (n.startsWith('apps/desktop/src/okvevo/')) return true
  if (/^apps\/desktop\/src\/app\/settings\/okvevo-locked-prefs[^/]*\.ts$/.test(n)) return true
  if (/^apps\/desktop\/src\/app\/settings\/settings-ui-policy[^/]*\.ts$/.test(n)) return true
  if (n.startsWith('apps/desktop/e2e/okvevo/')) return true
  if (n.startsWith('brand/')) return true
  if (n.startsWith('scripts/okvevo/')) return true
  if (n.startsWith('docs/okvevo/')) return true
  if (n.startsWith('.cursor/agents/')) return true
  if (n.startsWith('graphify-out/')) return true
  return false
}

function main() {
  const args = process.argv.slice(2)
  let base = DEFAULT_BASE
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--base' && args[i + 1]) {
      base = args[++i]
    }
  }

  const out = execFileSync('git', ['diff', '--name-only', `${base}..HEAD`], {
    cwd: REPO_ROOT,
    encoding: 'utf8'
  })
  const files = out
    .split('\n')
    .map(s => s.trim())
    .filter(Boolean)

  /** @type {string[]} */
  const bad = []
  for (const f of files) {
    if (!isAllowed(f)) bad.push(f)
  }

  if (bad.length) {
    console.error('check_v4_paths: FAIL — paths outside allowlist (or forbidden deps):')
    for (const f of bad) console.error(`  - ${f}`)
    process.exit(1)
  }

  console.log(`check_v4_paths: OK (${files.length} paths since ${base})`)
}

main()
