# OkVevo KEEP-PATCH ledger

Hard cap: **3** edits to upstream-owned files. Prefer extension points.

Pinned upstream tag: **v0.23.0**.

## Active

Count = **4**. Upstream Python, the bundle scripts, and `ci.yaml` match staging.
OkVevo gates live on the `okvevo-*` workflows. Drift skips the four files below.

- `lefthook.yml` — `extends: [scripts/okvevo/lefthook.yml]` only; OkVevo brand/asset-spec pre-commit gates stay OkVevo-owned
- `agent/auxiliary_client.py` — `_to_async_client` keeps `X-OkVevo-Org` when the sync base URL is the portal. The rebuilt `AsyncOpenAI` uses `DefaultAsyncHttpxClient` and `async_portal_http_client` (`okvevo_org_headers`). Drift skips this file in `check_upstream_delta.sh`.
- `.gitignore` — ignores `.cursor/coordination/`
- `docs/fork-deltas/portal-gateway-billing.md` — desktop billing header and sponsored row

Identity uses generated `SOUL.md` (`scripts/okvevo/make_soul.py`) plus
`agent.platform_hints.desktop.append`. LLM routing, credits, and media live in
`plugins/okvevo` and `plugins/model-providers/okvevo`.

`install_script.rs` is **not** patched. Customer packs should use
`HERMES_DESKTOP_VARIANT=bundled` (agent-payload in extraResources) instead of
a first-run clone. Unpackaged/dev `bootstrap-runner.ts` still swaps the GitHub
URL to `Jaikarans2003/OkVevo-Nia`.

Root `package-lock.json` may differ from the tag for desktop packaging
(lockfile delta, not a Python KEEP-PATCH). Drift skips this one file.
The Active list above is skipped by drift `is_owned`.
Billing display uses portal `GET /api/billing/summary` (no Firebase client SDK).

## UI overrides (Vite shadow)

Files under `apps/desktop/src/okvevo/overrides/` mirror `apps/desktop/src/`.
`scripts/okvevo/check_overrides.mjs` (from `check_upstream_delta.sh`) requires
each mirror’s upstream original blob SHA at the pinned tag. Paths are relative
to `apps/desktop/src/`. Empty until Phase 4+ lands real overrides.

<!-- okvevo-overrides -->
- `lib/icons.ts` — blob `0dd5627e6b0c6bf7bffa33db6333af71eb027de6`
- `components/ui/codicon.tsx` — blob `59eadaf733baf8c11eb2c1bca851ff80056a1233`
- `components/ui/loader.tsx` — blob `985a50cf596c1f6aa6ec36883cd3898d8555f7b7`
- `components/ui/card-stack.tsx` — blob `db968aee976457f166e8778cefd047ffa797a7ad`
- `components/ui/button.tsx` — blob `a99fd9febe04e22234606f29d80bc2956346bfe4`
- `components/ui/badge.tsx` — blob `3d8c43d8f80f3a4d125c8b562682426d1691690b`
- `components/ui/control.ts` — blob `473d43700b7b2d083d99640afc123b8610c98172`
- `components/ui/input.tsx` — blob `9789cf0687faae98c7aebe6c8e82ea85c2c38d1c`
- `components/ui/textarea.tsx` — blob `432d91d05a3c99d6cff71493a3de6c20ac9eb594`
- `components/ui/select.tsx` — blob `f8438e761ad3f4ea545d5e4d1ca8437126c1f1a5`
- `components/ui/switch.tsx` — blob `8a58e41ec0483015a2a43646e0f7e9018f91db91`
- `components/ui/segmented-control.tsx` — blob `7c162063fc2560abfef5f8b32f99caf9dbd60240`
- `components/ui/search-field.tsx` — blob `269d5501fe3f78764b80422c53eb08538d6b69e7`
- `components/ui/dialog-portal-context.ts` — blob `88dde1f6b958e373fe0cd5f0c1e53f793227a057`
- `app/settings/combobox-input.tsx` — blob `e545e0e5318194855a2b1fee8b1c10d598a2935a`
- `components/ui/menu.ts` — blob `f50f5ce91014a3a88ba7365e4826c2fd7221f909`
- `components/ui/dialog.tsx` — blob `d374714e6d82bb300e49e955aa478a5e9f9b95b0`
- `components/ui/confirm-dialog.tsx` — blob `e9dcd4f18c0806f3a1a46be968c56a94c5905c77`
- `components/ui/dropdown-menu.tsx` — blob `863bbd0756d60145f26698cb8b9ff0d204cb16d7`
- `components/ui/popover.tsx` — blob `4df768eee47fcf577b71fc9e4cd6974f761157f9`
- `components/ui/command.tsx` — blob `fcdf0f891fa536c5f21636a5d6885003c2373abb`
- `components/ui/tooltip.tsx` — blob `7ef1fe4ae8096f45dd3bf68a0ca8ca44dc98d1ac`
- `components/ui/tooltip.css` — blob `5cc5f7ce6c4f7c8b56c9bc361e5e8648021cb2d3`
- `components/ui/tooltip-placement.ts` — blob `3d0564e39fbc7ff1a6cf46316e24aaa73012bc6c`
- `components/ui/action-status.tsx` — blob `039d6b56605861397c8a7b8af52f5103eca26605`
- `components/ui/keyboard-first.ts` — blob `17253744485c6f23a16237060b1432dd73d6c25b`
<!-- /okvevo-overrides -->

## UI/packaging deltas

`apps/desktop` and `apps/bootstrap-installer` differ from `v0.23.0`. They are
not KEEP-PATCH (fork-owned packaging/UI). `scripts/okvevo/check_upstream_delta.sh`
fails if `git diff --name-only v0.23.0` for either tree does not match the
corresponding list **exactly**.

<!-- okvevo-delta:apps/bootstrap-installer -->
- `apps/bootstrap-installer/public/apple-touch-icon.png`
- `apps/bootstrap-installer/public/nia.png`
- `apps/bootstrap-installer/src-tauri/icons/128x128.png`
- `apps/bootstrap-installer/src-tauri/icons/128x128@2x.png`
- `apps/bootstrap-installer/src-tauri/icons/32x32.png`
- `apps/bootstrap-installer/src-tauri/icons/icon.icns`
- `apps/bootstrap-installer/src-tauri/icons/icon.ico`
- `apps/bootstrap-installer/src-tauri/src/bootstrap.rs`
- `apps/bootstrap-installer/src-tauri/tauri.conf.json`
- `apps/bootstrap-installer/src/components/brand-mark.tsx` — BrandMark imports brand okvevo.png (not nous-girl)
- `apps/bootstrap-installer/src/styles.css`
<!-- /okvevo-delta:apps/bootstrap-installer -->

<!-- okvevo-delta:apps/desktop -->
- `apps/desktop/THIRD_PARTY_NOTICES.txt`
- `apps/desktop/e2e/boot.spec.ts`
- `apps/desktop/e2e/fixtures.ts`
- `apps/desktop/e2e/update/harness.ts`
- `apps/desktop/electron-builder.config.cjs`
- `apps/desktop/electron/api-transport.ts`
- `apps/desktop/electron/app-icon.ts`
- `apps/desktop/electron/backend-connection-state.ts`
- `apps/desktop/electron/backend-env.test.ts`
- `apps/desktop/electron/backend-env.ts`
- `apps/desktop/electron/backend-health.test.ts`
- `apps/desktop/electron/backend-health.ts`
- `apps/desktop/electron/backend-ready.ts`
- `apps/desktop/electron/bootstrap-failure-copy.ts`
- `apps/desktop/electron/bootstrap-runner.ts`
- `apps/desktop/electron/challenge-window.ts`
- `apps/desktop/electron/connection-config.test.ts`
- `apps/desktop/electron/connection-config.ts`
- `apps/desktop/electron/connection-registry.ts`
- `apps/desktop/electron/dashboard-token.ts`
- `apps/desktop/electron/desktop-remote-route.ts`
- `apps/desktop/electron/desktop-uninstall.ts`
- `apps/desktop/electron/gateway-download-transport.ts`
- `apps/desktop/electron/gateway-file-download-transport.ts`
- `apps/desktop/electron/gateway-file-download.ts`
- `apps/desktop/electron/hardening.ts`
- `apps/desktop/electron/host-backend-singleton.ts`
- `apps/desktop/electron/local-backend-lifecycle.test.ts`
- `apps/desktop/electron/local-backend-lifecycle.ts`
- `apps/desktop/electron/local-gateway-python.ts`
- `apps/desktop/electron/local-gateway.ts`
- `apps/desktop/electron/main.ts` — quit, update, and ensure call `okvevo-gateway-lifecycle`; the start-time check stays in that module
- `apps/desktop/electron/managed-ssh-update.ts`
- `apps/desktop/electron/mcp-oauth-callback-ipc.ts`
- `apps/desktop/electron/media-protocol.ts`
- `apps/desktop/electron/minimize-to-tray-native-fixture/main.ts`
- `apps/desktop/electron/minimize-to-tray.ts`
- `apps/desktop/electron/native-auth-decisions.ts`
- `apps/desktop/electron/native-oauth-login.ts`
- `apps/desktop/electron/notification-ipc.ts`
- `apps/desktop/electron/notification-linux.ts`
- `apps/desktop/electron/oauth-login-window.ts`
- `apps/desktop/electron/okvevo-about.test.ts`
- `apps/desktop/electron/okvevo-about.ts`
- `apps/desktop/electron/okvevo-auth-flow.test.ts`
- `apps/desktop/electron/okvevo-auth-flow.ts`
- `apps/desktop/electron/okvevo-auth-store.test.ts`
- `apps/desktop/electron/okvevo-auth-store.ts`
- `apps/desktop/electron/okvevo-auth.test.ts`
- `apps/desktop/electron/okvevo-auth.ts`
- `apps/desktop/electron/okvevo-build-channel.d.ts`
- `apps/desktop/electron/okvevo-config-migration.test.ts`
- `apps/desktop/electron/okvevo-config-migration.ts`
- `apps/desktop/electron/okvevo-env.test.ts`
- `apps/desktop/electron/okvevo-env.ts`
- `apps/desktop/electron/okvevo-feed.test.ts`
- `apps/desktop/electron/okvevo-feed.ts`
- `apps/desktop/electron/okvevo-gateway-lifecycle.ts` — stop packaged gateway on quit/update; signal a PID only when its start time matches; never a CLI gateway
- `apps/desktop/electron/okvevo-gateway-lifecycle.test.ts` — a reused PID is never signaled; the same PID and start time still stops
- `apps/desktop/e2e/okvevo/packed-quit-relaunch.spec.ts` — Mac pack E2E: quit→relaunch and leftover-gateway takeover
- `apps/desktop/electron/plugin-files-hardening.test.ts` — asserts the OkVevo plugin-file refusal copy
- `apps/desktop/electron/plugin-files-spellings.test.ts` — describe title follows the OkVevo plugin-file refusal copy
- `apps/desktop/electron/plugin-files.ts` — plugin-file refusals name OkVevo data (v0.23.0 copy)
- `apps/desktop/electron/portal-session.ts`
- `apps/desktop/electron/preload.ts`
- `apps/desktop/electron/primary-remote-startup.ts` — OkVevo remote boot progress copy (v0.23.0 moved it out of main.ts)
- `apps/desktop/electron/quick-entry.ts`
- `apps/desktop/electron/quit-guard.ts`
- `apps/desktop/electron/remote-lifecycle.ts`
- `apps/desktop/electron/remote-liveness.ts`
- `apps/desktop/electron/renderer-load-error-page.ts`
- `apps/desktop/electron/source-backend.ts`
- `apps/desktop/electron/ssh-connection.ts`
- `apps/desktop/electron/ssh-shared-profile-backend.ts` — OkVevo remote-profile error copy
- `apps/desktop/electron/terminal-ipc.ts`
- `apps/desktop/electron/update-handoff-report.test.ts` — asserts the OkVevo update-failed dialog copy (v0.23.0 test pins Hermes wording)
- `apps/desktop/electron/update-handoff-report.ts`
- `apps/desktop/electron/update-hold-wiring.ts`
- `apps/desktop/electron/update-marker-gate.ts`
- `apps/desktop/electron/update-stop-remedy.ts` — OkVevo downgrade-refused message (guide URL still upstream, PRE-LIVE-BACKLOG)
- `apps/desktop/electron/updater-process.ts`
- `apps/desktop/electron/updater/app-installer.ts`
- `apps/desktop/electron/updater/checkout.ts`
- `apps/desktop/electron/updater/mac.ts`
- `apps/desktop/electron/updater/store.ts`
- `apps/desktop/electron/vscode-marketplace.ts`
- `apps/desktop/electron/window-below.ts`
- `apps/desktop/electron/windows-hermes-path.ts`
- `apps/desktop/electron/windows-remote-lifecycle.ts`
- `apps/desktop/electron/zoom.ts`
- `apps/desktop/index.html`
- `apps/desktop/package.json`
- `apps/desktop/product-identity.cjs`
- `apps/desktop/resources/ffmpeg-licenses/SOURCE-OFFER.txt`
- `apps/desktop/scripts/after-pack.mjs` — restoreLegacyMacIcon copies brand .icns via okvevo-brand-paths
- `apps/desktop/scripts/after-pack.test.mjs` — asserts restored icon matches brand, not Hermes assets/
- `apps/desktop/scripts/before-build.mjs` — calls overlayBrandAssets before MSIX staging
- `apps/desktop/scripts/before-pack.mjs`
- `apps/desktop/scripts/build-ffmpeg-macos.mjs`
- `apps/desktop/scripts/build.mjs`
- `apps/desktop/scripts/bundle-electron-main.mjs`
- `apps/desktop/scripts/ci-assert-bundled-pack.mjs`
- `apps/desktop/scripts/ci-assert-packaged-icons.mjs` — post-pack brand icon hash + asar Hermes-mark gate
- `apps/desktop/scripts/ci-desktop-version.mjs`
- `apps/desktop/scripts/ci-desktop-version.test.mjs`
- `apps/desktop/scripts/ci-map-pack-env.mjs`
- `apps/desktop/scripts/ci-map-pack-env.test.mjs`
- `apps/desktop/scripts/ci-prepare-bundled-payload.sh`
- `apps/desktop/scripts/ensure-ffmpeg-win-mirror.mjs` — seed/verify R2 `deps/ffmpeg/` zip + optional cold wipe before pack fetch
- `apps/desktop/scripts/fetch-ffmpeg.mjs` — Windows primary via `OKVEVO_FFMPEG_MIRROR` / `OKVEVO_WIN_FFMPEG_MIRROR` (R2 `deps/ffmpeg/`); keep `BTBN.url` as upstream pin only (do not rewrite to R2)
- `apps/desktop/scripts/fetch-ffmpeg-win-mirror.selfcheck.mjs` — assert Windows mirror override does not rewrite `BTBN.url`
- `apps/desktop/scripts/notarize.mjs`
- `apps/desktop/scripts/okvevo-brand-paths.mjs` — brand icon path helpers for pack hooks
- `apps/desktop/scripts/okvevo-feed-urls.mjs`
- `apps/desktop/scripts/okvevo-feed-urls.test.mjs`
- `apps/desktop/scripts/okvevo-overrides-plugin.mjs` — Vite `src/` → `src/okvevo/overrides/` shadow + `@upstream/` bypass (skipped under VITEST)
- `apps/desktop/scripts/okvevo-overrides-plugin.test.mjs`
- `apps/desktop/scripts/overlay-brand-assets.mjs` — brand/assets → tree overlay (CLI root = hermes-agent)
- `apps/desktop/scripts/overlay-brand-assets.test.mjs` — overlay + brand≠Hermes hash guard
- `apps/desktop/scripts/prepare-app-icon.mjs`
- `apps/desktop/scripts/prepare-packaging-tools.mjs`
- `apps/desktop/scripts/publish-release-feed.mjs`
- `apps/desktop/scripts/publish-release-feed.test.mjs`
- `apps/desktop/scripts/require-release-secrets.mjs`
- `apps/desktop/scripts/require-release-secrets.test.mjs`
- `apps/desktop/scripts/resolve-build-channel.mjs`
- `apps/desktop/scripts/resolve-build-channel.test.mjs`
- `apps/desktop/scripts/run-electron-builder.mjs`
- `apps/desktop/scripts/run-internal-builder.mjs`
- `apps/desktop/scripts/set-exe-identity.mjs` — stamps brand .ico via okvevo-brand-paths
- `apps/desktop/scripts/sign-windows.mjs`
- `apps/desktop/scripts/smoke-release-feed.mjs`
- `apps/desktop/scripts/smoke-release-feed.test.mjs`
- `apps/desktop/scripts/test-desktop.mjs`
- `apps/desktop/scripts/write-okvevo-pack-env.mjs`
- `apps/desktop/scripts/write-okvevo-pack-env.test.mjs`
- `apps/desktop/src/api/client.ts`
- `apps/desktop/src/api/config.ts`
- `apps/desktop/src/api/dial-readiness.ts` — OkVevo gateway not-connected / timeout copy (v0.23.0 moved it out of client.ts)
- `apps/desktop/src/api/plugins.ts`
- `apps/desktop/src/api/remote-canonical-negotiation.test.ts` — asserts the OkVevo gateway readiness copy
- `apps/desktop/src/app/artifacts/artifact-utils.ts`
- `apps/desktop/src/app/artifacts/index.test.ts`
- `apps/desktop/src/app/capabilities/catalog/catalog-detail.tsx`
- `apps/desktop/src/app/capabilities/scope-selector.tsx`
- `apps/desktop/src/app/chat/composer/hooks/use-voice-live-conversation.ts`
- `apps/desktop/src/app/chat/right-rail/preview-pane.tsx`
- `apps/desktop/src/app/gateway/hooks/use-gateway-boot.test.tsx` — asserts the OkVevo remote boot copy
- `apps/desktop/src/app/gateway/hooks/use-gateway-boot.ts`
- `apps/desktop/src/app/gateway/hooks/use-gateway-request.ts`
- `apps/desktop/src/app/messaging/index.tsx`
- `apps/desktop/src/app/pet-generate/components/generate-unavailable.test.tsx`
- `apps/desktop/src/app/pet-generate/components/generate-unavailable.tsx`
- `apps/desktop/src/app/pet-overlay/pet-overlay-app.tsx`
- `apps/desktop/src/app/quick-entry/quick-entry-app.tsx`
- `apps/desktop/src/app/session/hooks/use-message-stream/gateway-event/message-stream.ts`
- `apps/desktop/src/app/session/hooks/use-message-stream/gateway-event/status.ts`
- `apps/desktop/src/app/session/hooks/use-message-stream/index.ts`
- `apps/desktop/src/app/session/hooks/use-model-controls.test.tsx`
- `apps/desktop/src/app/settings/about-settings.test.ts`
- `apps/desktop/src/app/settings/billing/api.test.ts`
- `apps/desktop/src/app/settings/billing/dev-fixtures.ts`
- `apps/desktop/src/app/settings/billing/errors.test.ts`
- `apps/desktop/src/app/settings/billing/index.test.tsx`
- `apps/desktop/src/app/settings/billing/index.tsx`
- `apps/desktop/src/app/settings/billing/use-billing-state.test.ts`
- `apps/desktop/src/app/settings/billing/use-billing-state.ts`
- `apps/desktop/src/app/settings/billing/use-charge-poller.test.ts`
- `apps/desktop/src/app/settings/constants.ts`
- `apps/desktop/src/app/settings/gateway-settings.tsx`
- `apps/desktop/src/app/settings/helpers.test.ts`
- `apps/desktop/src/app/settings/index.tsx`
- `apps/desktop/src/app/settings/model-settings.tsx`
- `apps/desktop/src/app/settings/okvevo-locked-prefs.ts`
- `apps/desktop/src/app/settings/providers-settings.test.tsx`
- `apps/desktop/src/app/settings/settings-search.test.ts`
- `apps/desktop/src/app/settings/settings-search.ts`
- `apps/desktop/src/app/settings/settings-ui-policy.test.ts`
- `apps/desktop/src/app/settings/settings-ui-policy.ts`
- `apps/desktop/src/app/settings/use-settings-search.ts`
- `apps/desktop/src/app/shell/model-catalog-menu.test.tsx`
- `apps/desktop/src/app/shell/model-catalog-menu.tsx`
- `apps/desktop/src/app/shell/model-menu-panel.tsx`
- `apps/desktop/src/app/shell/titlebar-controls.tsx`
- `apps/desktop/src/app/shell/titlebar.ts`
- `apps/desktop/src/components/assistant-ui/thread/assistant-message.test.tsx`
- `apps/desktop/src/components/assistant-ui/thread/assistant-message.tsx`
- `apps/desktop/src/components/assistant-ui/thread/message-reactions.tsx`
- `apps/desktop/src/components/assistant-ui/thread/status.tsx`
- `apps/desktop/src/components/assistant-ui/tool/approval.tsx` — enter/exit motion uses OkVevo `okvevoDur.slow` / `okvevoEase.out` (P4.5; full override deferred until P5/P8 primitives exist for the import gate)
- `apps/desktop/src/components/assistant-ui/tool/fallback-model.test.ts`
- `apps/desktop/src/components/boot-failure-overlay.test.tsx`
- `apps/desktop/src/components/boot-failure-overlay.tsx`
- `apps/desktop/src/components/brand-mark.tsx` — BrandMark imports brand okvevo.png (not nous-girl)
- `apps/desktop/src/components/chat/intro-copy.jsonl`
- `apps/desktop/src/components/chat/intro.test.tsx`
- `apps/desktop/src/components/chat/intro.tsx`
- `apps/desktop/src/components/chat/wordmark.tsx`
- `apps/desktop/src/components/desktop-install-overlay.test.tsx`
- `apps/desktop/src/components/desktop-install-overlay.tsx`
- `apps/desktop/src/components/onboarding/index.test.tsx`
- `apps/desktop/src/components/onboarding/index.tsx`
- `apps/desktop/src/components/onboarding/providers.tsx`
- `apps/desktop/src/components/pane-shell/tree/store.ts`
- `apps/desktop/src/components/provider-status-chip.test.tsx`
- `apps/desktop/src/components/provider-status-chip.tsx`
- `apps/desktop/src/components/send-diagnostics-dialog.tsx`
- `apps/desktop/src/components/version-details.tsx`
- `apps/desktop/src/contrib/plugin-files.ts` — OkVevo "no plugin file access" copy
- `apps/desktop/src/contrib/runtime-loader.ts`
- `apps/desktop/src/global.d.ts`
- `apps/desktop/src/i18n/catalog.ts`
- `apps/desktop/src/i18n/en.ts`
- `apps/desktop/src/i18n/okvevo-catalog.test.ts`
- `apps/desktop/src/lib/boot-failure.test.ts` — asserts the OkVevo load-failure screen
- `apps/desktop/src/lib/boot-failure.ts` — OkVevo wordmark and heading on the v0.23.0 load-failure screen
- `apps/desktop/src/lib/browser-notifications.ts` — OkVevo notification title fallback
- `apps/desktop/src/lib/build-channel.ts`
- `apps/desktop/src/lib/commit-changelog.ts`
- `apps/desktop/src/lib/desktop-fs.ts`
- `apps/desktop/src/lib/desktop-git.ts`
- `apps/desktop/src/lib/desktop-slash-commands.ts`
- `apps/desktop/src/lib/error-surface.ts`
- `apps/desktop/src/lib/keybinds/plugin-actions.ts`
- `apps/desktop/src/lib/mcp-dashboard-oauth.ts`
- `apps/desktop/src/lib/model-options.test.ts`
- `apps/desktop/src/lib/model-status-label.test.ts`
- `apps/desktop/src/lib/model-status-label.ts`
- `apps/desktop/src/lib/okvevo-billing-listener.selfcheck.ts`
- `apps/desktop/src/lib/okvevo-billing-listener.test.ts`
- `apps/desktop/src/lib/okvevo-billing-listener.ts`
- `apps/desktop/src/lib/plugin-catalog.ts`
- `apps/desktop/src/lib/product.ts`
- `apps/desktop/src/lib/provider-branding.test.ts`
- `apps/desktop/src/lib/provider-branding.ts`
- `apps/desktop/src/lib/provider-limit.ts`
- `apps/desktop/src/lib/sibling-ws-url.ts`
- `apps/desktop/src/lib/user-facing-error.ts`
- `apps/desktop/src/lib/yolo-session.ts`
- `apps/desktop/src/main.tsx` — imports `okvevo/okvevo.css` immediately after `styles.css`
- `apps/desktop/src/plugins/hermes-bots/canonical-chat.ts`
- `apps/desktop/src/plugins/hermes-bots/canonical-group-locales.ts` — group-chat error copy names OkVevo in every locale
- `apps/desktop/src/plugins/hermes-bots/canonical-group-send.ts`
- `apps/desktop/src/plugins/hermes-bots/chat-empty.test.tsx`
- `apps/desktop/src/plugins/hermes-bots/data.identity.test.ts`
- `apps/desktop/src/plugins/hermes-bots/data.ts`
- `apps/desktop/src/plugins/hermes-bots/group-chat.test.ts`
- `apps/desktop/src/plugins/hermes-bots/group-chat.ts`
- `apps/desktop/src/plugins/hermes-bots/group-rounds.ts`
- `apps/desktop/src/plugins/hermes-bots/i18n.ts`
- `apps/desktop/src/plugins/hermes-bots/labels.ts`
- `apps/desktop/src/plugins/hermes-bots/model-picker.test.tsx`
- `apps/desktop/src/plugins/hermes-bots/model-picker.tsx`
- `apps/desktop/src/plugins/hermes-bots/relay.test.ts`
- `apps/desktop/src/plugins/hermes-bots/roster-pane-dialogs.tsx`
- `apps/desktop/src/plugins/hermes-bots/routing.test.ts`
- `apps/desktop/src/plugins/hermes-bots/row-helpers.test.ts`
- `apps/desktop/src/plugins/hermes-bots/skills-hub-picker.test.tsx`
- `apps/desktop/src/plugins/hermes-bots/skills-hub.tsx`
- `apps/desktop/src/plugins/hermes-bots/soul.test.ts`
- `apps/desktop/src/plugins/kanban/i18n.ts`
- `apps/desktop/src/plugins/kanban/transfer.ts`
- `apps/desktop/src/plugins/radio/plugin.js`
- `apps/desktop/src/sdk/index.ts`
- `apps/desktop/src/store/browser-tab-title.test.ts` — asserts the OkVevo tab title
- `apps/desktop/src/store/browser-tab-title.ts` — OkVevo tab title
- `apps/desktop/src/store/gateway.ts`
- `apps/desktop/src/store/notifications.ts`
- `apps/desktop/src/store/okvevo-auth.test.ts`
- `apps/desktop/src/store/okvevo-auth.ts`
- `apps/desktop/src/store/onboarding-local-runtime.test.ts` — asserts the OkVevo local-model hint
- `apps/desktop/src/store/onboarding-scope.ts`
- `apps/desktop/src/store/onboarding.ts`
- `apps/desktop/src/store/profile-share.test.ts`
- `apps/desktop/src/store/profile-share.ts`
- `apps/desktop/src/store/projects.ts`
- `apps/desktop/src/store/prompts.ts`
- `apps/desktop/src/store/quick-entry.ts`
- `apps/desktop/src/store/reactions-enabled.ts`
- `apps/desktop/src/store/secondary-negotiated-wire.test.ts` — asserts the OkVevo gateway negotiation copy
- `apps/desktop/src/store/send-diagnostics.ts`
- `apps/desktop/src/store/session-no-reply.ts`
- `apps/desktop/src/store/statusbar-prefs.ts`
- `apps/desktop/src/store/wake-word.ts`
- `apps/desktop/src/store/zoom.ts`
- `apps/desktop/src/styles.css`
- `apps/desktop/src/themes/backend-sync.test.ts`
- `apps/desktop/src/themes/context.tsx`
- `apps/desktop/src/themes/presets.test.ts`
- `apps/desktop/src/themes/presets.ts`
- `apps/desktop/src/themes/request.test.tsx`
- `apps/desktop/src/themes/skin.ts`
- `apps/desktop/src/vite-env.d.ts`
- `apps/desktop/vite.config.ts` — registers `okvevoOverridesPlugin()` (pre) for UI shadow overrides; aliases `lucide-react` → `src/okvevo/shims/lucide-react.ts` (Phosphor PuzzlePiece)
- `apps/desktop/vitest.config.ts`
- `apps/desktop/src/okvevo/fonts-integrity.test.ts`
- `apps/desktop/src/okvevo/okvevo.css` — global OkVevo tokens/bridges + Ubuntu @font-face loaded after styles.css
- `apps/desktop/src/okvevo/okvevo-css.test.ts`
- `apps/desktop/src/okvevo/override-contract.ts` — type-level AssertOverrideContract / ExpectTrue helpers
- `apps/desktop/src/okvevo/override-contract.test.ts`
- `apps/desktop/src/okvevo/overrides/.gitkeep` — override mirror root (empty until later phases)
- `apps/desktop/src/okvevo/overrides/contracts.ts` — per-override `AssertOverrideContract` registry (+ `@upstream/*` smoke)
- `apps/desktop/src/okvevo/overrides/components/ui/menu.ts` — P5.2 OkVevo shared menu chrome
- `apps/desktop/src/okvevo/overrides/components/ui/menu.test.ts` — P5.2 menu/dialog/tooltip smoke test
- `apps/desktop/src/okvevo/overrides/components/ui/dialog.tsx` — P5.2 OkVevo Dialog override
- `apps/desktop/src/okvevo/overrides/components/ui/confirm-dialog.tsx` — P5.2 OkVevo ConfirmDialog override
- `apps/desktop/src/okvevo/overrides/components/ui/dropdown-menu.tsx` — P5.2 OkVevo DropdownMenu override
- `apps/desktop/src/okvevo/overrides/components/ui/popover.tsx` — P5.2 OkVevo Popover override
- `apps/desktop/src/okvevo/overrides/components/ui/command.tsx` — P5.2 OkVevo Command override
- `apps/desktop/src/okvevo/overrides/components/ui/tooltip.tsx` — P5.2 OkVevo Tip/Tooltip override
- `apps/desktop/src/okvevo/overrides/components/ui/tooltip.css` — P5.2 OkVevo tooltip motion/styles
- `apps/desktop/src/okvevo/overrides/components/ui/tooltip-placement.ts` — P5.2 tooltip placement map mirror
- `apps/desktop/src/okvevo/overrides/components/ui/action-status.tsx` — P5.2 ActionStatus for ConfirmDialog
- `apps/desktop/src/okvevo/overrides/components/ui/keyboard-first.ts` — P5.2 keyboard-first helper for Command
- `apps/desktop/e2e/okvevo/brand-detector.ts` — P1.6 runtime brand detector for before-screens
- `apps/desktop/e2e/okvevo/ui-screens.spec.ts` — P1.6 inventory before-screens Playwright capture
- `apps/desktop/src/okvevo/fonts/SHA256SUMS` — P3.6 Ubuntu font integrity sums
- `apps/desktop/src/okvevo/fonts/UFL.txt` — P3.6 Ubuntu Font Licence
- `apps/desktop/src/okvevo/fonts/Ubuntu-Bold.woff2` — P3.6 bundled Ubuntu Bold
- `apps/desktop/src/okvevo/fonts/Ubuntu-BoldItalic.woff2` — P3.6 bundled Ubuntu Bold Italic
- `apps/desktop/src/okvevo/fonts/Ubuntu-Italic.woff2` — P3.6 bundled Ubuntu Italic
- `apps/desktop/src/okvevo/fonts/Ubuntu-Medium.woff2` — P3.6 bundled Ubuntu Medium
- `apps/desktop/src/okvevo/fonts/Ubuntu-Regular.woff2` — P3.6 bundled Ubuntu Regular
- `apps/desktop/src/okvevo/fonts/UbuntuMono-Bold.woff2` — P3.6 bundled Ubuntu Mono Bold
- `apps/desktop/src/okvevo/fonts/UbuntuMono-Regular.woff2` — P3.6 bundled Ubuntu Mono Regular
- `apps/desktop/src/okvevo/motion.ts` — P4.4 OkVevo motion duration/easing tokens
- `apps/desktop/src/okvevo/motion.test.ts` — P4.4 motion token + reduced-motion tests
- `apps/desktop/src/okvevo/p4-icon-motion-verify.test.tsx` — P4.6 banned icon class + reduced-motion verify
- `apps/desktop/src/okvevo/shims/lucide-react.ts` — P4.3 lucide-react → Phosphor shim
- `apps/desktop/src/okvevo/shims/lucide-react.test.ts` — P4.3 lucide shim smoke test
- `apps/desktop/src/okvevo/overrides/lib/icons.ts` — P4.2 Phosphor icons override
- `apps/desktop/src/okvevo/overrides/lib/icons.test.ts` — P4.2 icons override contract test
- `apps/desktop/src/okvevo/overrides/components/ui/codicon.tsx` — P4.3 Codicon → Phosphor override
- `apps/desktop/src/okvevo/overrides/components/ui/codicon.test.ts` — P4.3 codicon override smoke test
- `apps/desktop/src/okvevo/overrides/components/ui/loader.tsx` — P4.5 OkVevo Loader override
- `apps/desktop/src/okvevo/overrides/components/ui/loader.test.ts` — P4.5 Loader override smoke test
- `apps/desktop/src/okvevo/overrides/components/ui/card-stack.tsx` — P4.5 CardStack OkVevo timing override
- `apps/desktop/src/okvevo/overrides/components/ui/button.tsx` — P5.1 OkVevo Button override
- `apps/desktop/src/okvevo/overrides/components/ui/button.test.ts` — P5.1 Button/control variant smoke test
- `apps/desktop/src/okvevo/overrides/components/ui/badge.tsx` — P5.1 OkVevo Badge override
- `apps/desktop/src/okvevo/overrides/components/ui/control.ts` — P5.1 OkVevo controlVariants
- `apps/desktop/src/okvevo/overrides/components/ui/input.tsx` — P5.1 OkVevo Input override
- `apps/desktop/src/okvevo/overrides/components/ui/textarea.tsx` — P5.1 OkVevo Textarea override
- `apps/desktop/src/okvevo/overrides/components/ui/select.tsx` — P5.1 OkVevo Select override
- `apps/desktop/src/okvevo/overrides/components/ui/switch.tsx` — P5.1 OkVevo Switch override
- `apps/desktop/src/okvevo/overrides/components/ui/segmented-control.tsx` — P5.1 OkVevo SegmentedControl override
- `apps/desktop/src/okvevo/overrides/components/ui/search-field.tsx` — P5.1 OkVevo SearchField override
- `apps/desktop/src/okvevo/overrides/components/ui/dialog-portal-context.ts` — P5.1 portal context mirror for Select
- `apps/desktop/src/okvevo/overrides/app/settings/combobox-input.tsx` — P5.1 OkVevo ComboboxInput override
- `apps/desktop/tsconfig.json` — `@upstream/*` → `./src/*` for override contracts
- `apps/desktop/src/components/model-picker.tsx`
- `apps/desktop/src/components/model-visibility-dialog.tsx`
- `apps/desktop/src/lib/model-options.ts`
- `apps/desktop/src/plugins/hermes-bots/create-dialog.tsx`
- `apps/desktop/src/plugins/hermes-bots/profile-ops.ts`
- `apps/desktop/e2e/okvevo/gateway-mock.ts`
- `apps/desktop/e2e/okvevo/packed-chat.spec.ts`
- `apps/desktop/e2e/okvevo/playwright.config.ts`
- `apps/desktop/e2e/okvevo/vendor-guard.ts`
- `apps/desktop/e2e/okvevo/vendor-guard.unit.test.ts`
- `apps/desktop/src/lib/okvevo-provision.ts`
- `apps/desktop/electron/okvevo-block-stack.ts` — workaround event_loop_block_stack (WORKAROUNDS.md)
- `apps/desktop/electron/okvevo-block-stack.test.ts` — behavior test for event_loop_block_stack
- `apps/desktop/src/plugins/hermes-bots/okvevo-groups-all-profiles.tsx` — workaround groups_all_profiles (WORKAROUNDS.md)
- `apps/desktop/src/plugins/hermes-bots/okvevo-groups-all-profiles.test.tsx` — behavior test for groups_all_profiles, toggle on and off
- `apps/desktop/src/plugins/hermes-bots/roster-pane.tsx` — one import line: the group list comes from okvevo-groups-all-profiles
- `apps/desktop/src/store/notifications.test.ts` — restart label compared against the branded catalog (TRANSLATIONS.en), not raw en
- `apps/desktop/electron/okvevo-e2e-auth.d.ts` — __OKVEVO_E2E_AUTH__ ambient type for the packed-app E2E sign-in variant (PR 1.3)
- `apps/desktop/e2e/okvevo/packed-signin-chat.spec.ts` — PR 1.3 fresh-install sign-in → default-chat packed E2E
- `apps/desktop/e2e/core/harness.ts` — sandbox cleanup retries rmSync: a dying backend recreates files after the SIGKILL sweep (ENOTEMPTY raced the public-pack skip path)
- `apps/desktop/scripts/resolve-e2e-auth.mjs` — OKVEVO_E2E_AUTH flag resolver + source strip that keeps the e2e hook out of public packs
- `apps/desktop/scripts/e2e-auth-trace.test.mjs` — strip + no-trace unit tests
- `apps/desktop/scripts/check-no-e2e-auth.mjs` — CI gate: packed public bundle carries no e2e sign-in hook marker
- `apps/desktop/src/plugins/hermes-bots/labels.ts` — OkVevo agent fallback name and comments (the default_agent_label hook was removed at v0.23.0)
- `apps/desktop/e2e/okvevo-ui-contract.spec.ts` — hard per-OS UI-CONTRACT visual suite (6 public screens)
- `apps/desktop/e2e/visual-snapshot.ts` — assertContractScreenshot hard baseline helper for UI-CONTRACT
- `apps/desktop/e2e/okvevo-ui-contract.spec.ts-snapshots/contract-about-darwin.png` — UI-CONTRACT baseline (macOS)
- `apps/desktop/e2e/okvevo-ui-contract.spec.ts-snapshots/contract-about-win32.png` — UI-CONTRACT baseline (Windows)
- `apps/desktop/e2e/okvevo-ui-contract.spec.ts-snapshots/contract-bots-darwin.png` — UI-CONTRACT baseline (macOS)
- `apps/desktop/e2e/okvevo-ui-contract.spec.ts-snapshots/contract-bots-win32.png` — UI-CONTRACT baseline (Windows)
- `apps/desktop/e2e/okvevo-ui-contract.spec.ts-snapshots/contract-chat-darwin.png` — UI-CONTRACT baseline (macOS)
- `apps/desktop/e2e/okvevo-ui-contract.spec.ts-snapshots/contract-chat-win32.png` — UI-CONTRACT baseline (Windows)
- `apps/desktop/e2e/okvevo-ui-contract.spec.ts-snapshots/contract-model-menu-darwin.png` — UI-CONTRACT baseline (macOS)
- `apps/desktop/e2e/okvevo-ui-contract.spec.ts-snapshots/contract-model-menu-win32.png` — UI-CONTRACT baseline (Windows)
- `apps/desktop/e2e/okvevo-ui-contract.spec.ts-snapshots/contract-settings-darwin.png` — UI-CONTRACT baseline (macOS)
- `apps/desktop/e2e/okvevo-ui-contract.spec.ts-snapshots/contract-settings-win32.png` — UI-CONTRACT baseline (Windows)
- `apps/desktop/e2e/okvevo-ui-contract.spec.ts-snapshots/contract-sign-in-darwin.png` — UI-CONTRACT baseline (macOS)
- `apps/desktop/e2e/okvevo-ui-contract.spec.ts-snapshots/contract-sign-in-win32.png` — UI-CONTRACT baseline (Windows)
- `apps/desktop/src/app/chat/composer/composer-disclaimer.tsx` — OkVevo composer disclaimer under the dock
- `apps/desktop/src/app/chat/composer/composer-disclaimer.test.tsx` — unit coverage for composer disclaimer
- `apps/desktop/src/app/chat/composer/index.tsx` — mount ComposerDisclaimer below the dock
- `apps/desktop/src/i18n/types.ts` — disclaimer copy type for OkVevo catalog
- `apps/desktop/src/app/chat/composer/hooks/use-at-completions-contrib.test.tsx` — @ merge / twin-claim unit coverage (Hotfix 2.2 @okvevo)
- `apps/desktop/src/plugins/hermes-bots/plugin.tsx` — one-line hook → okvevo-mention-alias always-claim (@okvevo + twins)
- `apps/desktop/src/plugins/hermes-bots/plugin.mentions.test.ts` — @okvevo mention menu tests (incl. focused-default)
- `apps/desktop/src/plugins/hermes-bots/group-rounds.primary-alias.test.ts` — @okvevo primary alias routing tests
- `apps/desktop/src/plugins/hermes-bots/okvevo-mention-alias.ts` — OkVevo-owned always-emit @okvevo claim
- `apps/desktop/src/plugins/hermes-bots/okvevo-mention-alias.test.ts` — unit for always-emit claim
- `apps/desktop/e2e/okvevo/packed-mention-menu.contract.ts` — settled @ menu text contract for packed E2E
- `apps/desktop/e2e/okvevo/packed-mention-menu.contract.unit.test.ts` — test-the-test: fails without @okvevo / while Looking up…
- `apps/desktop/e2e/okvevo/packed-mention-menu.spec.ts` — packed @ menu Mac+Win gate
- `apps/desktop/scripts/okvevo-dmg-layout.mjs` — DMG layout SoT reader for electron-builder
- `apps/desktop/scripts/ci-assert-dmg-layout.mjs` — CI assert dmg-layout.json ↔ builder + PNG sizes
- `apps/desktop/src/themes/presets.ts` — brand orange `#ff6d1f`; DEFAULT_TYPOGRAPHY Ubuntu/Ubuntu Mono + CJK/emoji only
<!-- /okvevo-delta:apps/desktop -->

## Retired

None yet.
