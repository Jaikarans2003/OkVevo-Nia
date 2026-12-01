# Brand-leak baseline (before the revamp)

Where "Hermes", "Nous", `hermes-agent`, `~/.hermes` / `.hermes` or `HERMES_*` can reach a user of the public desktop build on `okvevo/staging` at `8824f7e7cc`. The revamp ends at zero (PROMPT.md §1 rule 3); P9's `e2e/okvevo/no-upstream-brand.spec.ts` proves it at runtime.

The rule here is PROMPT.md's, which is stricter than the fork's earlier one:
- The About line "Built on Hermes Agent by Nous Research" **counts as a leak** and leaves the UI. The MIT `LICENSE` stays inside the bundle, not displayed.
- File paths shown on screen that contain `.hermes` count.
- Internal identifiers do not count while they stay out of sight: package name, `~/.hermes` on disk, CLI name, IPC channels (`hermes:*`), `hermes://` protocol, CSS variables, file names.

## Summary

| Bucket | Count | Meaning |
|---|---|---|
| Masked "Hermes" in bundled text | about 2,561 source lines across all locales (582 English) | `rewriteRemainingHermes` in `apps/desktop/src/i18n/catalog.ts:15-18` turns them into OkVevo at load; `src/i18n/okvevo-catalog.test.ts` shows none survive except the attribution |
| Live leaks, listed below | 40 rows | Text, links or paths that are not rewritten |
| ...of which reachable on a public build today | 7 rows (L5, L8, L9, L19, L36, L37, L38) | Seen in normal use |
| ...conditional | 25 rows | Only on certain errors, update states, free tier, non-English locale, or palette pages |
| ...hidden on public | 8 rows | On surfaces the settings policy or `LOCAL_ONLY_V1` hides, or not rendered (still fixed if the revamp touches them) |
| Extra live "Nous" lines in English text | about 117 lines in `src/i18n/en*.ts` | Billing, free tier, gateway, connectors, diagnostics. The overlay does not rewrite "Nous". Most sit on hidden provider/Nous-billing surfaces; P9's runtime check is the judge |
| Upstream install URL in other locales | 7 files | `hermes-agent.nousresearch.com/install.sh` in `zh`, `ja`, `ru`, `fr`, `es`, `de`, `zh-hant_settings` |
| Internal, not counted | about 3,200+ lines | IPC, imports, env names, storage keys, type names, `data-hermes-*`, comments, logs |

A runtime count (same detector as the P9 spec: `/hermes|nous/i` in `innerText`, `title`, `aria-label`, `placeholder`, `alt`, window title and native menu labels) is taken on the "before" screens in P1.6 and added at the end of this file.

## Live leaks

Reach: **Reachable** = public build, normal use; **Conditional** = only in the stated state; **Hidden** = surface hidden on public (`FEATURE-INVENTORY.md` IDs).

| # | file:line | Text | Surface | Reach |
|---|---|---|---|---|
| L1 | `src/themes/presets.ts:135` | `Nous` | theme name | Conditional: palette theme pages (CP3, CP6); Appearance tab hidden |
| L2 | `src/themes/presets.ts:136` | `GitHub chrome, Nous blue accent` | theme description | Conditional: as L1 |
| L3 | `src/themes/presets.ts:335` | `Nous Alt` | theme name | Conditional: as L1 |
| L4 | `src/themes/accents.ts:24` | `Nous blue` | accent name | Conditional: as L1 |
| L5 | `src/i18n/en.ts:2243` | `Skills Hub` | skills hub picker title | Reachable: Capabilities (R3) |
| L6 | `src/i18n/de.ts:2604` | `Skills Hub` | same, German | Conditional: German locale |
| L7 | `src/i18n/es.ts:2595` | `Skills Hub` | same, Spanish | Conditional: Spanish locale |
| L8 | `src/i18n/en_catalog.ts:68` | `Built and maintained by Nous Research.` | catalog source blurb | Reachable: Capabilities catalog |
| L9 | `src/i18n/en_catalog.ts:69` | `…verified by Nous.` | catalog source blurb | Reachable: Capabilities catalog |
| L10 | `src/i18n/en_shared_metrics.ts:17` | `…sends stats to Nous once a day…` | metrics consent (D5) | Conditional: OkVevo defaults pre-answer "off" (`okvevo/config/okvevo-defaults.yaml:72-76`), so it does not prompt |
| L11 | `src/i18n/en_shared_metrics.ts:19` | `Share with Nous` | metrics consent | Conditional: as L10 |
| L12 | `src/i18n/en_shared_metrics.ts:22` | `Share usage stats with Nous` | metrics consent | Conditional: as L10 |
| L13 | `src/i18n/en_boot.ts:68` | `Nous Cloud agent is down` | boot copy | Hidden: cloud (`LOCAL_ONLY_V1`) |
| L14 | `src/i18n/en.ts:503` | `Send diagnostics to Nous` | send diagnostics (D22) | Conditional: diagnostics flow |
| L15 | `src/i18n/en.ts:1501` | `curl -fsSL https://hermes-agent.nousresearch.com/install.sh` | install hint | Conditional: install/repair guidance |
| L16 | `src/i18n/en.ts:3959` | `Nous` (provider name) | providers | Hidden: Providers (S10) |
| L17 | `src/i18n/en_billing.ts:6` | `Out of Nous credits` | billing notice | Hidden: Nous provider only; OkVevo uses its own provider |
| L18 | `src/store/shared-metrics.ts:7` | `hermes-agent.nousresearch.com/docs/…relay-shared-metrics` | link | Conditional: as L10 |
| L19 | `src/lib/docs.ts:7` → `components/boot-failure-overlay.tsx:484` | `hermes-agent.nousresearch.com/docs/user-guide/desktop` | docs button on "OkVevo couldn't start" | Reachable: boot failure (E7) |
| L20 | `src/lib/plugin-catalog.ts:30` | `https://hermes-agent.nousresearch.com` | plugin catalog link | Hidden: Plugins (S19) |
| L21 | `src/lib/plugin-catalog.ts:34` | `github.com/NousResearch/hermes-agent/compare` | plugin catalog link | Hidden: Plugins (S19) |
| L22 | `src/lib/error-surface.ts:370` | `hermes-agent.nousresearch.com/docs/user-guide/security#…` | error help link | Conditional: that error kind |
| L23 | `src/lib/error-surface.ts:371` | `hermes-agent.nousresearch.com/docs/user-guide/local-models#…` | error help link | Conditional: that error kind |
| L24 | `src/lib/error-surface.ts:377` | `https://portal.nousresearch.com` | error help link | Conditional: that error kind |
| L25 | `src/components/update-status.tsx:28` | `github.com/NousResearch/hermes-agent/releases` | update link | Conditional: update status |
| L26 | `src/components/update-status.tsx:29` | `https://hermes-agent.nousresearch.com/` | update link | Conditional: update status |
| L27 | `src/app/shell/terms-butterbar.tsx:8` | `portal.nousresearch.com/terms` | terms bar | Conditional: `$freeTierStatus.available` (`terms-butterbar.tsx:36`) |
| L28 | `src/app/shell/terms-butterbar.tsx:9` | `portal.nousresearch.com/privacy` | terms bar | Conditional: as L27 |
| L29 | `src/app/chat/sidebar/section-states.tsx:110` | `hermes-agent.nousresearch.com/docs/…session-storage-recovery` | corrupt-store notice (E4) | Conditional: corrupt store |
| L30 | `src/lib/update-notes.ts:9` | `NousResearch/hermes-agent` | release notes source | Conditional: updates overlay |
| L31 | `electron/update-stop-remedy.ts:9` | `hermes-agent.nousresearch.com/docs/getting-started/updating` | update-stop message | Conditional: update stopped |
| L32 | `electron/hub-iframe-policy.ts:15` | `https://hermes-agent.nousresearch.com` | iframe origin allowlist | Hidden: not rendered |
| L33 | `electron/hub-iframe-policy.ts:17` | `https://nousresearch.github.io` | iframe origin allowlist | Hidden: not rendered |
| L34 | `src/plugins/hermes-bots/skills-hub.tsx:27` | `…/hermes-agent/docs/skills?embed=picker` | skills hub fallback iframe | Conditional: primary picker URL fails |
| L35 | `src/components/onboarding/index.tsx:601` | `docs_url: 'https://portal.nousresearch.com'` | onboarding provider docs | Hidden: provider onboarding on public |
| L36 | `electron/okvevo-about.ts:2-3`; `brand/locales/desktop/okvevo-overrides.ts:1`; Settings › About | `Built on Hermes Agent by Nous Research.` | native About (M6), Settings › About (S20) | Reachable (PROMPT.md removes it) |
| L37 | `src/lib/display-path.ts` (collapses home to `~` only) | `~/.hermes/…` paths | tool rows, file paths, cwd, artifacts | Reachable: any path under the data folder |
| L38 | `src/components/desktop-install-overlay.tsx` | `…/hermes-home/hermes-agent` ("Will install to") | first-run install overlay (A6) | Reachable: first run without a backend (seen in P1.2 e2e run 1) |
| L39 | `src/plugins/hermes-bots/i18n.ts:205`; `src/plugins/kanban/i18n.ts:440` | `run hermes model`; `hermes project` | CLI hints | Conditional: bot model error; Kanban (off by default) |
| L40 | backend text (tool output, terminal output, errors, OAuth `displayName`) | `Hermes`, `.hermes`, `HERMES_*` | tool rows, terminal, errors | Conditional: dynamic; PROMPT.md's display-only mapper (Addendum §"What it maps") handles it |

## Masked (no action needed, keep the overlay working)

`brand/locales/desktop/okvevo-overrides.ts` (`rewriteOkvevoCopy`, `okvevoOverrides`) is merged by `withOkvevo()` in `apps/desktop/src/i18n/catalog.ts:15-18`. Examples that are rewritten today: `en.ts:4` "Let's get you setup with Hermes Agent", `en_first_run.ts:40` "Hi, I'm Hermes.", `en_boot.ts:6`, `en_gateway_host.ts:7,9`, `en.ts:413` "Update Hermes", `en.ts:1310`, `en_uninstall_section.ts:7`, `en_onboarding.ts:4`, `en_notices.ts:14`, `en_error_codes.ts:128`. `overlay-gaps.json` tracks locale keys still missing a non-English rewrite.

## How to repeat this audit

From the worktree root:

```bash
PAT='(?i)(hermes|nous\s*research|nousresearch\.com|hermes-agent|hermes\s+cloud|skills\s+hub)'
rg -n "$PAT" apps/desktop/src apps/desktop/electron brand/locales --glob '!**/*.{test,spec}.*' --glob '!**/e2e/**'
rg -c "(?i)hermes" apps/desktop/src/i18n/en*.ts
rg -n "(?i)\bnous\b|Nous Research|nousresearch" apps/desktop/src/i18n/en*.ts
rg -n "hermes-agent\.nousresearch|portal\.nousresearch|NousResearch" apps/desktop --glob '!**/*.{test,spec}.*'
(cd apps/desktop && npx vitest run src/i18n/okvevo-catalog.test.ts)
```

Sources: read-only audit subagent (2026-12-01), then reach checked by the main agent against `FEATURE-INVENTORY.md`, `settings-ui-policy.ts`, `okvevo-defaults.yaml`, `terms-butterbar.tsx` and `boot-failure-overlay.tsx`. Counts marked "about" are line counts from the search above, not de-duplicated by screen.
