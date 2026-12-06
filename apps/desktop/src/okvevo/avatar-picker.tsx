/**
 * Layout v3 F10 / v4 G9 — OkVevo AvatarPicker: gallery shapes × token hex × material.
 */
import { useMemo, useState } from 'react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

import { BotFace } from './bot-face'
import {
  encodeObaShape,
  OBA_COLOR_HEX,
  OBA_SHAPE_IDS,
  type ObaMaterialName,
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

const MATERIALS: { id: ObaMaterialName; label: string }[] = [
  { id: 'fluffy', label: 'Fluffy' },
  { id: 'flat', label: 'Flat' },
  { id: 'glass', label: 'Glass' }
]

export function AvatarPicker({ shape, color, onShape, onColor, onImage, generateSeed }: AvatarPickerProps) {
  const botName = generateSeed?.name || 'agent'
  const parts = useMemo(() => parseObaShape(shape, botName), [shape, botName])
  const [pickedShape, setPickedShape] = useState(parts.shapeId)
  const [pickedColor, setPickedColor] = useState(color || parts.color)
  const [pickedMaterial, setPickedMaterial] = useState<ObaMaterialName>(parts.material)

  const apply = (nextShape: string, nextColor: string, nextMaterial: ObaMaterialName = pickedMaterial) => {
    const wire = encodeObaShape(nextShape, nextColor, nextMaterial)
    setPickedShape(nextShape)
    setPickedColor(nextColor)
    setPickedMaterial(nextMaterial)
    onShape(wire)
    onColor(nextColor.toLowerCase())
    onImage(null)
  }

  const previewShape = encodeObaShape(pickedShape, pickedColor, pickedMaterial)

  return (
    <div className="mx-auto grid max-w-md gap-4" data-slot="okvevo-avatar-picker">
      <div className="flex flex-col items-center gap-3">
        <BotFace
          color={pickedColor}
          material={pickedMaterial}
          name={botName}
          shape={previewShape}
          size={72}
          still
        />
        <div className="flex flex-wrap justify-center gap-2">
          <Button
            onClick={() => {
              const auto = parseObaShape(null, botName)
              apply(auto.shapeId, auto.color, auto.material)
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
              apply(next.shapeId, next.color, next.material)
            }}
            size="sm"
            type="button"
            variant="secondary"
          >
            Randomize
          </Button>
        </div>
      </div>

      <fieldset className="grid gap-2 border-0 p-0">
        <legend className="text-[0.6875rem] font-semibold text-(--ui-text-quaternary)">Material</legend>
        <div aria-label="Avatar material" className="flex justify-center gap-2" role="radiogroup">
          {MATERIALS.map(entry => {
            const selected = pickedMaterial === entry.id

            return (
              <label
                className={cn(
                  'flex cursor-pointer items-center gap-2 rounded-[length:var(--okvevo-radius-md)] border px-3 py-1.5 text-[0.8125rem]',
                  selected
                    ? 'border-(--okvevo-accent) ring-2 ring-(--okvevo-accent) ring-offset-2 ring-offset-(--okvevo-surface-canvas)'
                    : 'border-(--okvevo-line-subtle)'
                )}
                key={entry.id}
              >
                <input
                  checked={selected}
                  className="sr-only"
                  name="oba-material"
                  onChange={() => apply(pickedShape, pickedColor, entry.id)}
                  type="radio"
                  value={entry.id}
                />
                <span aria-hidden className={selected ? 'font-semibold' : undefined}>
                  {selected ? '✓ ' : ''}
                  {entry.label}
                </span>
              </label>
            )
          })}
        </div>
      </fieldset>

      <div className="grid gap-1.5">
        <div className="text-[0.6875rem] font-semibold text-(--ui-text-quaternary)">Shape</div>
        <div className="flex flex-wrap justify-center gap-1.5">
          {OBA_SHAPE_IDS.map(id => (
            <button
              aria-label={id}
              aria-pressed={pickedShape === id}
              className={cn(
                'grid size-10 place-items-center rounded-[length:var(--okvevo-radius-md)] border border-transparent bg-(--okvevo-surface-raised) hover:bg-(--okvevo-surface-hover)',
                pickedShape === id && 'border-(--okvevo-line-subtle) bg-(--okvevo-surface-selected)'
              )}
              key={id}
              onClick={() => apply(id, pickedColor, pickedMaterial)}
              type="button"
            >
              <BotFace
                color={pickedColor}
                material={pickedMaterial}
                name={botName}
                shape={encodeObaShape(id, pickedColor, pickedMaterial)}
                size={28}
              />
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-1.5">
        <label className="text-[0.6875rem] font-semibold text-(--ui-text-quaternary)" htmlFor="okvevo-avatar-color">
          Custom color
        </label>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <input
            aria-label="Pick custom avatar color"
            className="size-10 cursor-pointer rounded-[length:var(--okvevo-radius-xs)] border border-(--okvevo-line-subtle) bg-transparent"
            id="okvevo-avatar-color"
            onChange={event => apply(pickedShape, event.target.value, pickedMaterial)}
            type="color"
            value={pickedColor.startsWith('#') ? pickedColor : `#${pickedColor}`}
          />
          {OBA_COLOR_HEX.map(hex => (
            <button
              aria-label={hex}
              aria-pressed={pickedColor.toLowerCase() === hex}
              className={cn(
                'size-7 rounded-full border-2',
                pickedColor.toLowerCase() === hex
                  ? 'border-(--okvevo-text-primary) ring-2 ring-(--okvevo-accent) ring-offset-2 ring-offset-(--okvevo-surface-canvas)'
                  : 'border-transparent'
              )}
              key={hex}
              onClick={() => apply(pickedShape, hex, pickedMaterial)}
              style={{ background: hex }}
              type="button"
            />
          ))}
        </div>
      </div>
    </div>
  )
}