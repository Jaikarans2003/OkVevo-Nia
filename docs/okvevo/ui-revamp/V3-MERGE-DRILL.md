# Layout v3 merge drill vs `v0.23.5`

Date: 2026-12-05. Tip: `58b3d3aabc`. Method: `git merge-tree --write-tree --messages v0.23.5 HEAD`.

| Metric | R1 | Layout v3 final |
| --- | --- | --- |
| Conflicted files | **20** | **23** |
| Hard ≤23 | PASS | **PASS** |
| Target ≤20 | PASS | **miss (−3)** |

## Conflict paths (23)

```
.npmrc
apps/desktop/e2e/fixtures.ts
apps/desktop/electron/main.ts
apps/desktop/package.json
apps/desktop/scripts/after-pack.mjs
apps/desktop/scripts/notarize.mjs
apps/desktop/src/app/chat/composer/index.tsx
apps/desktop/src/app/chat/sidebar/index.tsx
apps/desktop/src/app/gateway/hooks/use-gateway-boot.ts
apps/desktop/src/app/shell/model-catalog-menu.test.tsx
apps/desktop/src/components/assistant-ui/markdown-text.tsx
apps/desktop/src/components/assistant-ui/tool/fallback-model.test.ts
apps/desktop/src/plugins/hermes-bots/canonical-group-locales.ts
apps/desktop/src/plugins/hermes-bots/canonical-group-send.ts
apps/desktop/src/plugins/hermes-bots/create-dialog.tsx
apps/desktop/src/plugins/hermes-bots/data.ts
apps/desktop/src/plugins/hermes-bots/i18n.ts
apps/desktop/src/plugins/hermes-bots/roster-pane-toolbar.tsx
apps/desktop/src/sdk/index.ts
lefthook.yml
tree.
```

## Remediation

Whole-file Vite overrides for sidebar/roster/boot/create **broke the pack build** (relative imports under Rolldown). Kept F4 in upstream. Reset `boot-failure-overlay` to R1 tip to stay at the hard limit.
