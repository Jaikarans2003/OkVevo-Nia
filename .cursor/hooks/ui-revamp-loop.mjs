// Continues the OkVevo UI-revamp loop until done. Inert unless .cursor/ui-revamp/ACTIVE exists,
// and bound to the one conversation id stored in ACTIVE. Registered from Nia/.cursor/hooks.json.
import { readFileSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../..', import.meta.url));
const nia = resolve(root, '..', '..');
const state = join(root, '.cursor', 'ui-revamp');
const active = join(state, 'ACTIVE');
const reply = (o = {}) => { process.stdout.write(JSON.stringify(o)); process.exit(0); };

let input = {};
try { input = JSON.parse(readFileSync(0, 'utf8') || '{}'); } catch {}
if (!existsSync(active) || input.status !== 'completed') reply(); // not armed, user pressed Stop, or error

const owner = readFileSync(active, 'utf8').trim();
if (!owner) writeFileSync(active, String(input.conversation_id ?? ''));
else if (owner !== input.conversation_id) reply();

const sh = (c) => execSync(c, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
let outside = [];
try {
  const base = sh('git merge-base HEAD okvevo/staging');
  const allowed = /^(apps\/desktop\/|brand\/|docs\/okvevo\/|scripts\/okvevo\/|\.cursor\/)/;
  const changed = `${sh(`git diff --name-only ${base}`)}\n${sh('git ls-files --others --exclude-standard')}`;
  outside = changed.split('\n').filter((f) => f && !allowed.test(f));
} catch {}
if (outside.length) reply({ followup_message: `GUARDRAIL: files outside the allowed UI paths changed in ${root}: ${outside.join(', ')}. Revert them (backend and other upstream-owned files stay untouched), log it in ${join(state, 'progress.md')}, then continue.` });

const pf = join(state, 'progress.md');
const progress = existsSync(pf) ? readFileSync(pf, 'utf8') : '';
const report = join(root, 'docs', 'okvevo', 'ui-revamp', 'REPORT.md');
const done = progress.includes('ALL_PHASES_DONE') && !/^\s*- \[ \]/m.test(progress) && existsSync(report);
if (done) { rmSync(active); reply(); }

let budget = 110;
try { budget = Number(readFileSync(join(state, 'budget'), 'utf8').split('\n')[0]) || budget; } catch {}
const n = (input.loop_count ?? 0) + 1;
if (n > budget) reply({ followup_message: `[OkVevo UI revamp · loop ${n} · budget ${budget} reached] Finish the current item, write ${report} (done / remaining / blockers), then run the P10 cleanup in ${pf} in this one turn (push feat/okvevo-ui-revamp to okvevo, open the PR into staging), then stop.` });

const docs = join(root, 'docs', 'okvevo', 'ui-revamp');
reply({ followup_message: `[OkVevo UI revamp · loop ${n}/${budget}] Worktree: ${root}. Re-read ${join(docs, 'PROMPT.md')} (Addendum 2 wins, then Addendum 1), ${join(root, '.cursor', 'plans', 'okvevo-ui-revamp.plan.md')} and ${pf} (including its repo rules and parallel-work rules). Do the next unchecked item only: implement, verify, run the ui-revamp-judge subagent at phase ends, commit (named files only, never --no-verify), push feat/okvevo-ui-revamp to okvevo after each phase commit, tick it, append one line to the run log. Blocked? Mark it "- [!] BLOCKED: <what you need from Karan>" and move to the next independent item. Never open ${join(docs, 'references', 'evidence')} (clean-room). If ${join(nia, 'okvevo-ui-references', 'other')} has files not yet in ${join(docs, 'references', 'other')}, copy them in (that folder is gitignored) and use them from this round on.` });
