# Layout v3 merge drill vs `v0.23.5`

Date: 2026-12-05. Method: `git merge-tree --write-tree --messages v0.23.5 HEAD`.

| Metric | R1 | F10 tip (large overrides) | Final (F4 in upstream; boot/npmrc cleared) |
| --- | --- | --- | --- |
| Conflicted files | **20** | **24** then **20** (broken overrides) | **verify** |
| Hard ≤23 | PASS | FAIL → PASS (broken) | **target** |
| Target ≤20 | PASS | — | aim |

## Remediation notes

Whole-file Vite shadows for `sidebar` / `create-dialog` / `boot-failure` / `roster` **failed build** (relative imports + incomplete avatar re-exports under Rolldown). Reverted. Kept F4 in upstream ledgered paths. Cleared `boot-failure-overlay` back to R1 and dropped `.npmrc` open-bot-avatar exclude (install with Node 26 / `npm_config_min_release_age=0` when needed).

## Gate reading

Record conflict count after this tip; hard limit 23.
