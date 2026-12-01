// Blocks risky git commands, but only in the chat that owns the armed UI-revamp loop (the id in
// .cursor/ui-revamp/ACTIVE, plus subagent ids listed in children). Every other chat gets {} so
// Cursor's normal approval setting applies. Registered from Nia/.cursor/hooks.json.
import { readFileSync, existsSync, appendFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../..', import.meta.url));
const state = join(root, '.cursor', 'ui-revamp');
const read = (f) => { try { return readFileSync(join(state, f), 'utf8'); } catch { return ''; } };
const reply = (o = {}) => { process.stdout.write(JSON.stringify(o)); process.exit(0); };

let input = {};
try { input = JSON.parse(readFileSync(0, 'utf8') || '{}'); } catch {}
const owner = read('ACTIVE').trim();
if (!owner) reply();

const id = String(input.conversation_id ?? '');
const cmd = String(input.command ?? '');
try { appendFileSync(join(state, 'guard.log'), `${new Date().toISOString()}\t${id}\t${cmd.slice(0, 120).replace(/\s+/g, ' ')}\n`); } catch {}
const children = read('children').split('\n').map((s) => s.trim()).filter(Boolean);
if (id !== owner && !children.includes(id)) reply();

const push = String.raw`\bgit\b[^;&|\n]*?\spush\b[^;&|\n]*`;
const rules = [
  [new RegExp(`${push}(--force|\\s-f\\b|\\s\\+)`), 'force-push'],
  [new RegExp(`${push}\\b(staging|main|production)\\b`), 'push to a protected branch'],
  [new RegExp(`${push}\\sorigin\\b`), 'push to origin (Nous; push only okvevo)'],
  [/\bgh\s+pr\s+merge\b/, 'merging a PR (Karan merges)'],
  [/\bgit\b[^;&|\n]*?\sreset\s+--hard\b/, 'hard reset'],
  [/\bgit\b[^;&|\n]*?\sclean\s+-\w*f/, 'git clean'],
  [/--no-verify\b/, 'skipping git hooks'],
];
const hit = rules.find(([re]) => re.test(cmd));
reply(hit
  ? { permission: 'deny', user_message: `Blocked: ${hit[1]}.`, agent_message: `ui-revamp guard blocked ${hit[1]}. Use a safe alternative (git merge --abort, git worktree remove, git push okvevo feat/okvevo-ui-revamp).` }
  : {});
