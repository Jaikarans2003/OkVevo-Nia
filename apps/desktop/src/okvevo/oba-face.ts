/**
 * Layout v3 F10 / v4 G9 — open-bot-avatar shapes + vendor gallery.
 * Wire shape: `oba:<shapeId>:<#hex>` or `oba:<shapeId>:<#hex>:<material>`.
 */
import { type AvatarDefinition, examples, getExample, renderAvatarSvg, validateAvatar } from 'open-bot-avatar'
import { fluffy } from 'open-bot-avatar/materials/fluffy'
import { glass } from 'open-bot-avatar/materials/glass'

import book from './avatars/gallery/book.json'
import brain from './avatars/gallery/brain.json'
import bull from './avatars/gallery/bull.json'
import bunny from './avatars/gallery/bunny.json'
import camera from './avatars/gallery/camera.json'
import cat from './avatars/gallery/cat.json'
import cloud from './avatars/gallery/cloud.json'
import egg from './avatars/gallery/egg.json'
import ghost from './avatars/gallery/ghost.json'
import magnifier from './avatars/gallery/magnifier.json'
import paintBrush from './avatars/gallery/paint-brush.json'
import palette from './avatars/gallery/palette.json'
import rocket from './avatars/gallery/rocket.json'
import shield from './avatars/gallery/shield.json'
import star from './avatars/gallery/star.json'
import witchHat from './avatars/gallery/witch-hat.json'

/** OkVevo token hex palette for face fills (no Generate/Upload/Pet). */
export const OBA_COLOR_HEX = [
  '#ff6d1f',
  '#ff8a4a',
  '#ffd36a',
  '#e4ddd8',
  '#bcb2a9',
  '#333333',
  '#424242',
  '#2b2b2b'
] as const

const GALLERY_RAW: unknown[] = [
  book,
  brain,
  bull,
  bunny,
  camera,
  cat,
  cloud,
  egg,
  ghost,
  magnifier,
  paintBrush,
  palette,
  rocket,
  shield,
  star,
  witchHat
]

const GALLERY_DEFS: AvatarDefinition[] = []

for (const raw of GALLERY_RAW) {
  const result = validateAvatar(raw)

  if (result.ok) {
    GALLERY_DEFS.push(result.value)
  } else {
    // ponytail: skip invalid gallery JSON at load; picker still has package examples.
    console.warn('[okvevo] avatar gallery entry failed validateAvatar', result.errors)
  }
}

const EXAMPLE_DEFS = examples
  .map(example => validateAvatar(example))
  .filter((result): result is { ok: true; value: AvatarDefinition } => {
    if (!result.ok) {
      console.warn('[okvevo] open-bot-avatar example failed validateAvatar', result.errors)

      return false
    }

    return true
  })
  .map(result => result.value)

const ALL_DEFS = [...EXAMPLE_DEFS, ...GALLERY_DEFS]

/** Catalog shape ids (7 package examples + 16 OkVevo gallery). */
export const OBA_SHAPE_IDS = ALL_DEFS.map(def => def.id)

export type ObaMaterialName = 'flat' | 'fluffy' | 'glass'

export type ObaParts = { shapeId: string; color: string; material: ObaMaterialName }

const OBA_PREFIX = 'oba:'

const MATERIAL_BY_NAME: Record<ObaMaterialName, 'flat' | typeof fluffy | typeof glass> = {
  flat: 'flat',
  fluffy,
  glass
}

function hashBotId(text: string): number {
  let h = 2166136261

  for (const ch of text) {
    h ^= ch.charCodeAt(0)
    h = Math.imul(h, 16777619)
  }

  return h >>> 0
}

function parseMaterial(raw: string | undefined): ObaMaterialName {
  const name = (raw || 'fluffy').toLowerCase()

  if (name === 'flat' || name === 'fluffy' || name === 'glass') {
    return name
  }

  return 'fluffy'
}

export function isObaShape(shape: null | string | undefined): boolean {
  return typeof shape === 'string' && shape.startsWith(OBA_PREFIX)
}

export function encodeObaShape(shapeId: string, color: string, material: ObaMaterialName = 'fluffy'): string {
  const hex = color.startsWith('#') ? color.toLowerCase() : `#${color.toLowerCase()}`

  if (material === 'fluffy') {
    return `${OBA_PREFIX}${shapeId}:${hex}`
  }

  return `${OBA_PREFIX}${shapeId}:${hex}:${material}`
}

/** Parse `oba:id:#hex` or `oba:id:#hex:material`; legacy → deterministic hash of bot id. */
export function parseObaShape(shape: null | string | undefined, botId: string): ObaParts {
  if (isObaShape(shape)) {
    const rest = shape!.slice(OBA_PREFIX.length)
    const parts = rest.split(':')
    const color = parts[1]
    const shapeId = parts[0]

    if (shapeId && color && /^#[0-9a-fA-F]{3,8}$/.test(color) && OBA_SHAPE_IDS.includes(shapeId)) {
      return {
        shapeId,
        color: color.toLowerCase(),
        material: parseMaterial(parts[2])
      }
    }
  }

  const h = hashBotId(botId || 'agent')

  return {
    shapeId: OBA_SHAPE_IDS[h % OBA_SHAPE_IDS.length]!,
    color: OBA_COLOR_HEX[h % OBA_COLOR_HEX.length]!,
    material: 'fluffy'
  }
}

export function materialForName(name: ObaMaterialName) {
  return MATERIAL_BY_NAME[name]
}

export function obaDefinition(shapeId: string) {
  const fromCatalog = ALL_DEFS.find(def => def.id === shapeId)

  if (fromCatalog) {
    return fromCatalog
  }

  const example = getExample(shapeId)

  if (!example) {
    return null
  }

  const result = validateAvatar(example)

  return result.ok ? result.value : null
}

/** Still SVG for roster rows (no live mount). */
export function obaStillSvg(
  shapeId: string,
  color: string,
  size: number,
  material: ObaMaterialName = 'fluffy'
): string | null {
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
    time: 0,
    material: materialForName(material)
  })
}

export function randomObaShape(): string {
  const shapeId = OBA_SHAPE_IDS[Math.floor(Math.random() * OBA_SHAPE_IDS.length)]!
  const color = OBA_COLOR_HEX[Math.floor(Math.random() * OBA_COLOR_HEX.length)]!
  const material: ObaMaterialName[] = ['fluffy', 'flat', 'glass']
  const pick = material[Math.floor(Math.random() * material.length)]!

  return encodeObaShape(shapeId, color, pick)
}