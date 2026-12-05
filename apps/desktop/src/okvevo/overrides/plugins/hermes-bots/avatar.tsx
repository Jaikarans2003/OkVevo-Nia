/**
 * Layout v3 F10 — OkVevo BotFace via open-bot-avatar; re-export upstream helpers.
 *
 * Rolldown does not surface `export * from '@upstream/…'` as named exports to
 * importers (MISSING_EXPORT in CI pack/baselines). Re-export each symbol
 * explicitly, then shadow BotFace.
 */
export {
  AVATAR_PICKER_SHAPES,
  avatarColor,
  BLOB_KINDS,
  blobatarSvg,
  blobShapeString,
  botAppearance,
  defaultShapeFor,
  isBlobShape,
  parseBlobShape,
  startFaceClock,
  stopFaceClock
} from '@upstream/plugins/hermes-bots/avatar'

// eslint-disable-next-line perfectionist/sort-exports -- must follow upstream re-exports to shadow BotFace
export { BotFace } from '../../../bot-face'
