/**
 * Layout v3 F10 — shadow AvatarPicker (catalog × tokens; no Generate/Upload/Pet).
 * Named export after `export *` so OkVevo AvatarPicker wins (plan 5.4).
 */
export * from '@upstream/plugins/hermes-bots/avatar-picker'

// eslint-disable-next-line perfectionist/sort-exports -- must follow export * to shadow
export { AvatarPicker } from '../../../avatar-picker'
