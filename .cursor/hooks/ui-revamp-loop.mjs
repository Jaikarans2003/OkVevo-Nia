// Continues the OkVevo UI-revamp loop until done. Inert unless .cursor/ui-revamp/ACTIVE exists,
// and bound to the one conversation id stored in ACTIVE. Registered from Nia/.cursor/hooks.json.
import { readFileSync, writeFileSync, existsSync, rmSync, appendFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../..', import.meta.url));
const nia = resolve(root, '..', '..');
const state = join(root, '.cursor', 'ui-revamp');
const active = join(state, 'ACTIVE');
const cbPath = join(state, 'cb');
const reply = (o = {}) => { process.stdout.write(JSON.stringify(o)); process.exit(0); };

let input = {};
try { input = JSON.parse(readFileSync(0, 'utf8') || '{}'); } catch {}
if (!existsSync(active) || input.status !== 'completed') reply(); // not armed, user pressed Stop, or error

const owner = readFileSync(active, 'utf8').trim();
if (!owner) writeFileSync(active, String(input.conversation_id ?? ''));
else if (owner !== input.conversation_id) reply();

const sh = (c) => execSync(c, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();

let head = '';
try { head = sh('git rev-parse HEAD'); } catch {}

// Circuit breaker: progress = HEAD changed since previous stop. 3 consecutive same-HEAD stops → open.
let prevHead = '';
let streak = 0;
try {
  const lines = readFileSync(cbPath, 'utf8').trim().split('\n');
  prevHead = (lines[0] || '').trim();
  streak = Number(lines[1] || '0') || 0;
} catch {}

// Count this stop: same HEAD as last stop (or first observation) increments; a new HEAD resets to 0.
if (!head) streak = 0;
else if (!prevHead) streak = 1;
else if (head === prevHead) streak += 1;
else streak = 0; // a commit landed since the previous stop
try { writeFileSync(cbPath, `${head}\n${streak}\n`); } catch {}

const pf = join(state, 'progress.md');
const nextUnchecked = () => {
  try {
    const m = readFileSync(pf, 'utf8').match(/^\s*- \[ \] .+$/m);
    return m ? m[0].trim() : '(no unchecked item found)';
  } catch {
    return '(progress.md unreadable)';
  }
};

if (streak >= 3) {
  const blocked = nextUnchecked();
  const err = `CIRCUIT OPEN after ${streak} consecutive stops with no new commit (HEAD ${head || 'unknown'}).`;
  const note = [
    '',
    '## CIRCUIT OPEN',
    `- ${new Date().toISOString()}`,
    `- ${err}`,
    `- Blocked item: ${blocked}`,
    '- Exact error: loop stop hook saw the same git HEAD three times in a row (no progress.md tick/commit).',
    '- What Karan must do: fix the blocker (often a failed subagent or missing approval), then say yes in this chat to clear `.cursor/ui-revamp/cb` and re-arm `ACTIVE`. Do not run P10, do not rewrite REPORT.md, do not ready the PR while the circuit is open.',
    '',
  ].join('\n');
  try { appendFileSync(pf, note); } catch {}
  reply(); // no follow-up
}

let outside = [];
try {
  const base = sh('git merge-base HEAD okvevo/staging');
  const allowed = /^(apps\/desktop\/|brand\/|docs\/okvevo\/|scripts\/okvevo\/|\.cursor\/)/;
  const changed = `${sh(`git diff --name-only ${base}`)}\n${sh('git ls-files --others --exclude-standard')}`;
  outside = changed.split('\n').filter((f) => f && !allowed.test(f));
} catch {}
if (outside.length) reply({ followup_message: `GUARDRAIL: files outside the allowed UI paths changed in ${root}: ${outside.join(', ')}. Revert them (backend and other upstream-owned files stay untouched), log it in ${pf}, then continue.` });

const progress = existsSync(pf) ? readFileSync(pf, 'utf8') : '';
const report = join(root, 'docs', 'okvevo', 'ui-revamp', 'REPORT.md');
const done = progress.includes('ALL_PHASES_DONE') && !/^\s*- \[ \]/m.test(progress) && existsSync(report);
if (done) { rmSync(active); reply(); }

let budget = 110;
try { budget = Number(readFileSync(join(state, 'budget'), 'utf8').split('\n')[0]) || budget; } catch {}
const n = (input.loop_count ?? 0) + 1;

if (n > budget) {
  const remaining = [];
  try {
    for (const line of readFileSync(pf, 'utf8').split('\n')) {
      if (/^\s*- \[ \] /.test(line) || /^\s*- \[!\] /.test(line)) remaining.push(line.trim());
    }
  } catch {}
  const wrap = [
    '',
    `## BUDGET EXHAUSTED (loop ${n} > ${budget})`,
    `- ${new Date().toISOString()}`,
    '- Stopped without P10, without rewriting REPORT.md, and without opening or readying a PR.',
    `- Remaining work (${remaining.length} lines):`,
    ...remaining.map((l) => `  - ${l}`),
    '- Pushed branch backup only (if push succeeded). Re-arm later with a higher budget after Karan yes.',
    '',
  ].join('\n');
  try { appendFileSync(pf, wrap); } catch {}
  try { sh('git push okvevo feat/okvevo-ui-revamp'); } catch {}
  reply(); // no follow-up; do not open/ready PR
}

const docs = join(root, 'docs', 'okvevo', 'ui-revamp');
reply({
  followup_message:
    `[OkVevo UI revamp · loop ${n}/${budget}] Worktree: ${root}. ` +
    `Re-read ${join(docs, 'PROMPT.md')} (Addendum 2 wins, then Addendum 1), ` +
    `${join(root, '.cursor', 'plans', 'okvevo-ui-revamp.plan.md')} and ${pf} ` +
    `(including its repo rules and parallel-work rules). ` +
    `Do the next unchecked item only: implement, verify, run the ui-revamp-judge subagent at phase ends. ` +
    `Every Task/subagent must use model: inherit (never name a third-party model). ` +
    `End EVERY round by ticking progress.md and appending one run-log line, then commit those progress updates ` +
    `(named files only, never --no-verify) even when the round changed no product code ` +
    `(judge-only or check-only rounds still commit the tick so HEAD moves and the circuit breaker resets). ` +
    `Push feat/okvevo-ui-revamp to okvevo after each phase commit. ` +
    `Blocked? Mark it "- [!] BLOCKED: <what you need from Karan>" and halt (do not skip). ` +
    `Never open ${join(docs, 'references', 'evidence')} (clean-room). ` +
    `If ${join(nia, 'okvevo-ui-references', 'other')} has files not yet in ${join(docs, 'references', 'other')}, ` +
    `copy them in (that folder is gitignored) and use them from this round on.`,
});
