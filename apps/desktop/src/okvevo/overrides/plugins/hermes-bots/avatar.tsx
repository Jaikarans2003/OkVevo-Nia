/**
 * Layout v3 F10 — shadow BotFace via open-bot-avatar; keep upstream helpers.
 * Named export after `export *` so OkVevo BotFace wins (plan 5.4).
 */
export * from '@upstream/plugins/hermes-bots/avatar'

// eslint-disable-next-line perfectionist/sort-exports -- must follow export * to shadow
export { BotFace } from '../../../bot-face'
