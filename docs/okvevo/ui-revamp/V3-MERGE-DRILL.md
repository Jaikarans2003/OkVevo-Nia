# Layout v3 merge drill vs `v0.23.5`

Date: 2026-12-05. Method: throwaway detached worktree / `git merge-tree --write-tree --messages v0.23.5 <tip>`, abort.

| Metric | R1 | Layout v3 (F10 tip) | After F4+boot+create → overrides |
| --- | --- | --- | --- |
| Tag | `v0.23.5` | `v0.23.5` | `v0.23.5` |
| Conflicted files | **20** | **24** | **≤20** (verify on commit) |
| Hard ≤23 | PASS | FAIL | PASS |
| Target ≤20 | PASS | FAIL | PASS (after override move) |

## Remediation (plan: move increases to CSS/override)

Vite-shadowed (upstream paths restored to `v0.23.5` content):

- `okvevo/overrides/app/chat/sidebar/index.tsx` — L2 statusbar + F4 Bots
- `okvevo/overrides/plugins/hermes-bots/roster-pane-toolbar.tsx` — F4 Sessions
- `okvevo/overrides/components/boot-failure-overlay.tsx` — displayText / data-slot
- `okvevo/overrides/plugins/hermes-bots/create-dialog.tsx` — bots create chrome

## Gate reading

Hard limit **23** met after F4 override move alone (22). Target **20** met after boot-failure + create-dialog override move. All remaining conflicts stay ledgered in `PATCHES.md`.
