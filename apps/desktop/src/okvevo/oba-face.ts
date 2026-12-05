/**
 * Layout v3 F10 — open-bot-avatar shape encoding helpers.
 * Wire shape: `oba:<shapeId>:<#hex>` stored in BotMeta.shape.
 */
import { examples, getExample, renderAvatarSvg, validateAvatar } from 'open-bot-avatar'

/** Catalog shape ids from open-bot-avatar@0.5.2 examples. */
export const OBA_SHAPE_IDS = examples.map(example => example.id)

/** OkVevo token hex palette for face fills (no Generate/Upload/Pet). */
export const OBA_COLOR_HEX = [
  '#ff6d1f', // accent
  '#ff8a4a', // accent-hover
  '#ffd36a', // accent-warm
  '#e4ddd8', // text-primary / sand
  '#bcb2a9', // text-secondary
  '#333333', // surface-raised
  '#424242', // surface-selected
  '#2b2b2b' // canvas
] as const

const OBA_PREFIX = 'oba:'

export type ObaParts = { shapeId: string; color: string }

function hashBotId(text: string): number {
  let h = 2166136261

  for (const ch of text) {
    h ^= ch.charCodeAt(0)
    h = Math.imul(h, 16777619)
  }

  return h >>> 0
}

export function isObaShape(shape: null | string | undefined): boolean {
  return typeof shape === 'string' && shape.startsWith(OBA_PREFIX)
}

export function encodeObaShape(shapeId: string, color: string): string {
  const hex = color.startsWith('#') ? color.toLowerCase() : `#${color.toLowerCase()}`

  return `${OBA_PREFIX}${shapeId}:${hex}`
}

/** Parse `oba:id:#hex`; legacy / missing → deterministic hash of bot id. */
export function parseObaShape(shape: null | string | undefined, botId: string): ObaParts {
  if (isObaShape(shape)) {
    const rest = shape!.slice(OBA_PREFIX.length)
    const colon = rest.lastIndexOf(':')

    if (colon > 0) {
      const shapeId = rest.slice(0, colon)
      const color = rest.slice(colon + 1)

      if (OBA_SHAPE_IDS.includes(shapeId) && /^#[0-9a-fA-F]{3,8}$/.test(color)) {
        return { shapeId, color: color.toLowerCase() }
      }
    }
  }

  const h = hashBotId(botId || 'agent')

  return {
    shapeId: OBA_SHAPE_IDS[h % OBA_SHAPE_IDS.length]!,
    color: OBA_COLOR_HEX[h % OBA_COLOR_HEX.length]!
  }
}

export function obaDefinition(shapeId: string) {
  const example = getExample(shapeId)

  if (!example) {
    return null
  }

  const result = validateAvatar(example)

  return result.ok ? result.value : null
}

/** Still SVG for roster rows (no live mount). */
export function obaStillSvg(shapeId: string, color: string, size: number): string | null {
  const definition = obaDefinition(shapeId)

  if (!definition) {
    return null
  }

  return renderAvatarSvg(definition, {
    color,
    size,
    state: 'idle',
    mood: 'neutral',
    reducedMotion: true,
    time: 0
  })
}

export function randomObaShape(): string {
  const shapeId = OBA_SHAPE_IDS[Math.floor(Math.random() * OBA_SHAPE_IDS.length)]!
  const color = OBA_COLOR_HEX[Math.floor(Math.random() * OBA_COLOR_HEX.length)]!

  return encodeObaShape(shapeId, color)
}
