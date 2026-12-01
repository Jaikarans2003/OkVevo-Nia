// Continues the OkVevo UI-revamp loop until done. Inert unless .cursor/ui-revamp/ACTIVE exists,
// and bound to the one conversation id stored in ACTIVE. Registered from Nia/.cursor/hooks.json.
//
// Circuit breaker (Addendum 3): progress = [x] count rose OR a commit changed files outside
// `.cursor/ui-revamp/`. Three no-progress stops → CIRCUIT OPEN. Idle BLOCKED rounds must not commit.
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

export function countChecked(progressText) {
  const m = progressText.match(/^\s*- \[x\] /gm);
  return m ? m.length : 0;
}

/** True if the commit range touches anything outside `.cursor/ui-revamp/`. */
export function productChanged(sh, prevHead, head) {
  if (!prevHead || !head || prevHead === head) return false;
  let names = '';
  try {
    names = sh(`git diff --name-only ${prevHead}...${head}`);
  } catch {
    return false;
  }
  return names.split('\n').some((f) => f && !f.startsWith('.cursor/ui-revamp/'));
}

export function nextStreak({ prevHead, prevChecked, prevStreak, head, checked, productDiff }) {
  const progressed =
    checked > prevChecked || (head && prevHead && head !== prevHead && productDiff);
  if (progressed) return 0;
  if (!head) return 0;
  if (!prevHead) return 1;
  return (prevStreak || 0) + 1;
}

let input = {};
try { input = JSON.parse(readFileSync(0, 'utf8') || '{}'); } catch {}

// --self-test: no stdin contract; exercise progress vs idle streak only.
if (process.argv.includes('--self-test')) {
  const a = nextStreak({
    prevHead: 'aaa', prevChecked: 10, prevStreak: 2, head: 'bbb', checked: 10, productDiff: true,
  });
  if (a !== 0) throw new Error(`product commit should reset streak, got ${a}`);
  const b = nextStreak({
    prevHead: 'aaa', prevChecked: 10, prevStreak: 0, head: 'bbb', checked: 11, productDiff: false,
  });
  if (b !== 0) throw new Error(`[x] rise should reset streak, got ${b}`);
  const c1 = nextStreak({
    prevHead: 'aaa', prevChecked: 10, prevStreak: 0, head: 'aaa', checked: 10, productDiff: false,
  });
  const c2 = nextStreak({
    prevHead: 'aaa', prevChecked: 10, prevStreak: c1, head: 'aaa', checked: 10, productDiff: false,
  });
  const c3 = nextStreak({
    prevHead: 'aaa', prevChecked: 10, prevStreak: c2, head: 'aaa', checked: 10, productDiff: false,
  });
  if (c1 !== 1 || c2 !== 2 || c3 !== 3) throw new Error(`idle streak 1,2,3 got ${c1},${c2},${c3}`);
  const d = nextStreak({
    prevHead: 'aaa', prevChecked: 10, prevStreak: 2, head: 'bbb', checked: 10, productDiff: false,
  });
  if (d !== 3) throw new Error(`progress.md-only commit must NOT reset, got ${d}`);
  if (countChecked('- [x] a\n- [ ] b\n- [x] c\n') !== 2) throw new Error('countChecked');
  console.log('ui-revamp-loop self-test: ok');
  process.exit(0);
}

if (!existsSync(active) || input.status !== 'completed') reply(); // not armed, user pressed Stop, or error

const owner = readFileSync(active, 'utf8').trim();
if (!owner) writeFileSync(active, String(input.conversation_id ?? ''));
else if (owner !== input.conversation_id) reply();

const sh = (c) => execSync(c, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();

let head = '';
try { head = sh('git rev-parse HEAD'); } catch {}

const pf = join(state, 'progress.md');
let progressText = '';
try { progressText = readFileSync(pf, 'utf8'); } catch {}
const checked = countChecked(progressText);

let prevHead = '';
let prevStreak = 0;
let prevChecked = 0;
try {
  const lines = readFileSync(cbPath, 'utf8').trim().split('\n');
  prevHead = (lines[0] || '').trim();
  prevStreak = Number(lines[1] || '0') || 0;
  prevChecked = Number(lines[2] || '0') || 0;
} catch {}

const productDiff = productChanged(sh, prevHead, head);
const streak = nextStreak({
  prevHead, prevChecked, prevStreak, head, checked, productDiff,
});
try { writeFileSync(cbPath, `${head}\n${streak}\n${checked}\n`); } catch {}

const nextUnchecked = () => {
  try {
    const m = progressText.match(/^\s*- \[ \] .+$/m) || progressText.match(/^\s*- \[!\] .+$/m);
    return m ? m[0].trim() : '(no unchecked item found)';
  } catch {
    return '(progress.md unreadable)';
  }
};

if (streak >= 3) {
  const blocked = nextUnchecked();
  const err = `CIRCUIT OPEN after ${streak} consecutive no-progress stops (HEAD ${head || 'unknown'}, [x]=${checked}).`;
  const note = [
    '',
    '## CIRCUIT OPEN',
    `- ${new Date().toISOString()}`,
    `- ${err}`,
    `- Blocked item: ${blocked}`,
    '- Exact error: three stops with no rise in [x] count and no commit outside `.cursor/ui-revamp/` (Addendum 3).',
    '- What Karan must do: fix the blocker, then say yes in this chat to clear `.cursor/ui-revamp/cb` and re-arm `ACTIVE`. Do not run P10, do not rewrite REPORT.md, do not ready the PR while the circuit is open.',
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

const progress = progressText;
const report = join(root, 'docs', 'okvevo', 'ui-revamp', 'REPORT.md');
const done = progress.includes('ALL_PHASES_DONE') && !/^\s*- \[ \]/m.test(progress) && existsSync(report);
if (done) { rmSync(active); reply(); }

let budget = 110;
try { budget = Number(readFileSync(join(state, 'budget'), 'utf8').split('\n')[0]) || budget; } catch {}
const n = (input.loop_count ?? 0) + 1;

if (n > budget) {
  const remaining = [];
  try {
    for (const line of progressText.split('\n')) {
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
    `Re-read ${join(docs, 'PROMPT.md')} (Addendum 3 wins over Addendum 2C, then Addendum 2, then Addendum 1), ` +
    `${join(root, '.cursor', 'plans', 'okvevo-ui-revamp.plan.md')} and ${pf} ` +
    `(including its repo rules, shell waiver list, and parallel-work rules). ` +
    `Do the next unchecked item only: implement, verify, run the ui-revamp-judge subagent at phase ends. ` +
    `Every Task/subagent must use model: inherit (never name a third-party model). ` +
    `End every productive round by ticking progress.md and appending one run-log line, then commit ` +
    `(named files only, never --no-verify). Progress = [x] count rose OR commit touches files outside ` +
    `.cursor/ui-revamp/. Rounds that only log BLOCKED/waiting: do NOT commit. ` +
    `Push feat/okvevo-ui-revamp to okvevo after each phase commit. ` +
    `Blocked? Mark it "- [!] BLOCKED: <what you need from Karan>" and halt (do not skip). ` +
    `Never open ${join(docs, 'references', 'evidence')} (clean-room). ` +
    `If ${join(nia, 'okvevo-ui-references', 'other')} has files not yet in ${join(docs, 'references', 'other')}, ` +
    `copy them in (that folder is gitignored) and use them from this round on.`,
});
