/**
 * Layout v3 F10 — OkVevo AvatarPicker: catalog × token hex, Auto + Randomize.
 * No Generate / Upload / Pet tabs.
 */
import { useMemo, useState } from 'react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

import { BotFace } from './bot-face'
import {
  encodeObaShape,
  OBA_COLOR_HEX,
  OBA_SHAPE_IDS,
  parseObaShape,
  randomObaShape
} from './oba-face'

interface AvatarPickerProps {
  color: null | string
  generateSeed?: { description?: string; name?: string; title?: string } | null
  image: null | string
  onColor: (color: null | string) => void
  onImage: (image: null | string) => void
  onShape: (shape: string) => void
  shape: string
}

export function AvatarPicker({ shape, color, onShape, onColor, onImage, generateSeed }: AvatarPickerProps) {
  const botName = generateSeed?.name || 'agent'
  const parts = useMemo(() => parseObaShape(shape, botName), [shape, botName])
  const [pickedShape, setPickedShape] = useState(parts.shapeId)
  const [pickedColor, setPickedColor] = useState(color || parts.color)

  const apply = (nextShape: string, nextColor: string) => {
    setPickedShape(nextShape)
    setPickedColor(nextColor)
    onShape(encodeObaShape(nextShape, nextColor))
    onColor(nextColor)
    // Clear any legacy upload/generate image so the face shows.
    onImage(null)
  }

  return (
    <div className="grid gap-3" data-slot="okvevo-avatar-picker">
      <div className="flex items-center gap-3">
        <BotFace color={pickedColor} name={botName} shape={encodeObaShape(pickedShape, pickedColor)} size={72} />
        <div className="flex flex-wrap gap-2">
          <Button
            onClick={() => {
              const auto = parseObaShape(null, botName)
              apply(auto.shapeId, auto.color)
            }}
            size="sm"
            type="button"
            variant="secondary"
          >
            Auto
          </Button>
          <Button
            onClick={() => {
              const next = parseObaShape(randomObaShape(), botName)
              apply(next.shapeId, next.color)
            }}
            size="sm"
            type="button"
            variant="secondary"
          >
            Randomize
          </Button>
        </div>
      </div>

      <div className="grid gap-1.5">
        <div className="text-[0.6875rem] font-semibold text-(--ui-text-quaternary)">Shape</div>
        <div className="flex flex-wrap gap-1.5">
          {OBA_SHAPE_IDS.map(id => (
            <button
              aria-label={id}
              aria-pressed={pickedShape === id}
              className={cn(
                'grid size-10 place-items-center rounded-[length:var(--okvevo-radius-md)] border border-transparent bg-(--okvevo-surface-raised) hover:bg-(--okvevo-surface-hover)',
                pickedShape === id && 'border-(--okvevo-line-subtle) bg-(--okvevo-surface-selected)'
              )}
              key={id}
              onClick={() => apply(id, pickedColor)}
              type="button"
            >
              <BotFace color={pickedColor} name={botName} shape={encodeObaShape(id, pickedColor)} size={28} />
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-1.5">
        <div className="text-[0.6875rem] font-semibold text-(--ui-text-quaternary)">Color</div>
        <div className="flex flex-wrap gap-1.5">
          {OBA_COLOR_HEX.map(hex => (
            <button
              aria-label={hex}
              aria-pressed={pickedColor.toLowerCase() === hex}
              className={cn(
                'size-7 rounded-full border-2 border-transparent',
                pickedColor.toLowerCase() === hex && 'border-(--okvevo-text-primary)'
              )}
              key={hex}
              onClick={() => apply(pickedShape, hex)}
              style={{ background: hex }}
              type="button"
            />
          ))}
        </div>
      </div>
    </div>
  )
}
