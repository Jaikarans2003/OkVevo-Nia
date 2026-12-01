# OkVevo UI revamp — report (draft)

Status: in progress (not ALL_PHASES_DONE). Real P10 overwrites this.

## post-launch: full OkVevo rewrite candidates

Addendum 3 waives these Hermes shells for the theme-layer path. Later: rebuild as structure-true OkVevo overrides (stores/hooks/lib/i18n/types + primitives only — no wholesale Hermes mirror).

| Screen / surface | Waived paths (under `apps/desktop/src/`) | Why rewrite later |
| --- | --- | --- |
| Session rail | `app/chat/sidebar/chrome.tsx`, `index.tsx`, `session-row.tsx` | Claude-style rail structure from REFERENCE-SPEC-sessions; import-gate cascade if mirrored whole |
| Composer dock | `app/chat/composer/index.tsx` | Reference dock layout / density; large logic host |
| User bubbles | `components/assistant-ui/thread/user-message.tsx`, `user-edit-composer.tsx`, `typed-answer.tsx` | Bubble layout vs Hermes glass template |
| Intro splash | `components/chat/intro.tsx` | Already OkVevo splash classes; rewrite only if structure diverges further |
| Model / effort menus | `app/chat/composer/model-pill.tsx`, `reasoning-pill.tsx`, `app/shell/model-menu-panel.tsx`, `local-setup-menu-row.tsx`, `components/model-picker.tsx` | Catalog UX polish; controller stays Hermes until native rewrite |
| Statusbar | `app/shell/statusbar-controls.tsx`, `system-resources-statusbar.tsx` | Footer density / metering chrome |
| Bots roster | `plugins/hermes-bots/bot-row.tsx`, `roster-pane.tsx`, `roster-pane-toolbar.tsx` | Grok-style rail already themed via CSS; rewrite if row structure must diverge from Hermes |
| Bot profile | `plugins/hermes-bots/edit-profile-dialog.tsx`, `avatar-picker.tsx`, `profile-config.tsx` | OkVevo uses dialog (not Grok right rail); rewrite if structure must become a docked profile panel |
| Create bot | `plugins/hermes-bots/create-dialog.tsx` (shares `avatar-picker.tsx`) | Large create/advanced host; rewrite if create flow structure must diverge from Hermes |
| Canonical bot chat | `plugins/hermes-bots/chat-empty.tsx` | Empty splash only; rewrite if bots need a distinct identity-pill header vs Sessions chrome |
| Group chat | `plugins/hermes-bots/canonical-group-workspace.tsx`, `group-chat-view.tsx`, `group-room-ui.tsx`, `group-hold-status.tsx`, `canonical-group-row.tsx`, `canonical-group-details.tsx`, `canonical-group-header.tsx` | Structure-only in refs; rewrite if member braid / header pill / status braid must diverge further |
| Bot DMs | `plugins/hermes-bots/bot-row.tsx` (flag only; chat = canonical) | Spec: data distinction not a layout; rewrite only if DMs need a dedicated surface |
| Screen pane | `plugins/hermes-bots/screen-pane.tsx`, `screen-hero.tsx`, `screen-portal.tsx` | Remote desktop host; rewrite if control chrome must match a dedicated reference |
| Skills hub | `plugins/hermes-bots/skills-hub.tsx` | Embed + search host; rewrite if picker UX must leave the create/edit dialog |
| Capabilities | `app/capabilities/index.tsx`, `skills/skills-tab.tsx`, `plugins/plugins-tab.tsx`, `connectors/connectors-tab.tsx`, `toolsets/toolsets-tab.tsx`, catalog CSS hosts | Large catalog/MCP hosts; rewrite if board layout must leave Hermes catalog geometry |
| Settings | `app/settings/index.tsx`, `billing/index.tsx` (+ shared overlay rail / ListRow overrides) | Large settings IA host; rewrite if category rail / billing must leave OverlaySplitLayout |
| Sign-in | `components/free-tier/sign-in-dialog.tsx`, `notice-strip.tsx`, `app/shell/titlebar-controls.tsx` | Dialog already OkVevo-skinned; rewrite if sign-in must leave free-tier Dialog host |
| Boot connecting | `components/gateway-connecting-overlay.tsx` | Cinematic CONNECTING decode; rewrite if boot must leave DecodeText choreography |
| Install overlay | `components/desktop-install-overlay.tsx` | First-run bootstrap host; rewrite if setup choice / progress must leave Hermes install IA |
| Onboarding | `components/onboarding/index.tsx` (+ providers/flow) | Provider picker + free-tier intro; rewrite if first-run must leave Hermes overlay card |
| Boot-failure | `components/boot-failure-overlay.tsx` (+ `lib/boot-failure.ts` Ubuntu notice) | Recovery card / gateway settings embed; rewrite if recovery IA must leave Hermes modal |
| Command palette | `app/command-palette/index.tsx` (+ Command override) | Large action registry host; rewrite if palette IA must leave cmdk/HUD layout |
| Toasts | `components/notifications.tsx` | CardStack toast host; rewrite if note-strip must leave Alert/CardStack |
| Scrollbars | (theme via `okvevo.css` / `--dt-scrollbar-thumb`) | Hover fade only; rewrite if scroll-idle fade helper is required (DESIGN §8) |
| Kanban board | `plugins/kanban/board.tsx`, `board-switcher.tsx`, `plugin.tsx` | Multi-agent board host; rewrite if lanes/cards must leave Hermes kanban geometry |
| Bots routines | `plugins/hermes-bots/cron.tsx` | Cron list + create/detail dialogs; rewrite if routines must leave Hermes pane IA |
| Bot MCP setup | `plugins/hermes-bots/mcp-setup.tsx` | Inline capability leaf; rewrite if setup must leave profile/create hosts |
| Sidebar empty/error | `app/chat/sidebar/section-states.tsx` | Hermes list chrome; rewrite if empties must leave sidebar row geometry |
| Page loader | `components/page-loader.tsx` | Centered Loader host; rewrite if loading must leave rose-curve |
| Tool-call row | `components/assistant-ui/tool/fallback.tsx` | Large tool/IO host; rewrite if row chrome must leave Scaffold/Disclosure geometry |
| Tool-run group / ticker | `components/assistant-ui/tool/fallback.tsx`, `tool/run-ticker.tsx` | Grouping behaviour reused; rewrite if summary/ticker IA must leave Hermes ToolRun |
| TOOL_CARDS (TC1–TC7) | `clarify/core/shell.tsx`, `tool/delegate.tsx`, `catalog-install-tool.tsx`, `mcp-setup-tool.tsx`, `connector-tool.tsx`, `theme-picker/theme-tool.tsx`, `setup-beat/*`, `thread/message-parts.tsx` | Widget shells themed via slots; rewrite if cards must leave WIDGET_SHELL / Hermes offer IA |
| Approval card | `components/assistant-ui/tool/approval.tsx` | CardStack + choice menu host; rewrite if approval IA must leave Hermes queue/swipe |
| Prompt overlays | `components/prompt-overlays.tsx` | Sudo/secret/vault dialogs; rewrite if prompt IA must leave Dialog host |
| Approval-mode menu | `app/shell/approval-mode-menu.tsx` | Statusbar mode chip; rewrite if mode picker must leave statusbar menu |
| Terminal / ANSI | `components/chat/terminal-output.tsx`, `assistant-ui/ansi-text.tsx`, `lib/ansi.ts` | Chat stdout viewer + ANSI; rewrite if live xterm pane needs a separate recipe |
| Bots status lines | `group-room-ui.tsx`, `group-hold-status.tsx` + Sessions `composer-status-stack` / `status-row` / `tool-block` | Theme-layer identical recipe (P8.8); rewrite if bots need a dedicated status chrome vs Sessions |

P6–P8 should prefer the same theme-layer order; add new waiver rows here when a large Hermes shell is intentionally not overridden.

### Other post-launch follow-ups

- Known e2e harness limitation, not an app bug: second send / 8s wait in a mock session crashes the workspace tile. Karan verified the real staging app works (2026-12-02). Post-launch follow-up: investigate the mock-provider path.

## P9.1 static gates

See `docs/okvevo/ui-revamp/P9.1-STATIC.md`. Overrides / branding / upstream_delta / contrast **pass**. Typecheck/lint match or beat `BASELINE-TESTS.md`. Vitest UI failures that are intentional visual/copy are listed there (classic-skin, OkVevo theme lock, hermes-handle brand, catalog completeness, tool-group theme DOM).
