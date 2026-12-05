/**
 * Layout v3 F10 — OkVevo BotFace on open-bot-avatar@0.5.2.
 * Rows: still SVG. Large surfaces (size ≥ 64): mountAvatar.
 */
import { mountAvatar, type MountedAvatar } from 'open-bot-avatar/dom'
import { useLayoutEffect, useRef } from 'react'

import { obaDefinition, obaStillSvg, parseObaShape } from './oba-face'

type FaceMood = 'idle' | 'work' | 'think' | string

export interface BotFaceProps {
  color: string
  image?: null | string
  mood?: FaceMood
  name?: string
  shape: string
  size?: number
}

function mapMood(mood: FaceMood | undefined): {
  state: 'idle' | 'thinking' | 'working'
  mood: 'neutral' | 'happy'
} {
  if (mood === 'work') {
    return { state: 'working', mood: 'neutral' }
  }

  if (mood === 'think') {
    return { state: 'thinking', mood: 'neutral' }
  }

  return { state: 'idle', mood: 'neutral' }
}

export function BotFace({ shape, color, image, size = 36, name = 'agent', mood = 'idle' }: BotFaceProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const avatarRef = useRef<MountedAvatar | null>(null)
  const parts = parseObaShape(shape, name)
  const fill = color || parts.color
  const live = size >= 64 && !image
  const mapped = mapMood(mood)

  // Mount/destroy the live avatar on the host div (library lifecycle).
  useLayoutEffect(() => {
    if (!live) {
      avatarRef.current?.destroy()
      avatarRef.current = null

      return
    }

    const el = hostRef.current

    if (!el) {
      return
    }

    const definition = obaDefinition(parts.shapeId)

    if (!definition) {
      return
    }

    avatarRef.current?.destroy()
    avatarRef.current = mountAvatar(el, {
      definition,
      color: fill,
      state: mapped.state,
      mood: mapped.mood,
      label: '',
      reducedMotion: 'system'
    })

    return () => {
      avatarRef.current?.destroy()
      avatarRef.current = null
    }
  }, [live, parts.shapeId, fill, mapped.state, mapped.mood])

  if (image) {
    return (
      <img
        alt=""
        aria-hidden
        src={image}
        style={{
          width: size,
          height: size,
          borderRadius: '22%',
          objectFit: 'cover',
          display: 'block'
        }}
      />
    )
  }

  if (live) {
    return <div aria-hidden data-bot-face={name} ref={hostRef} style={{ width: size, height: size }} />
  }

  const svg = obaStillSvg(parts.shapeId, fill, size)

  if (!svg) {
    return (
      <span
        aria-hidden
        data-bot-face={name}
        style={{
          display: 'block',
          width: size,
          height: size,
          borderRadius: '22%',
          background: fill
        }}
      />
    )
  }

  return (
    <span
      aria-hidden
      dangerouslySetInnerHTML={{ __html: svg }}
      data-bot-face={name}
      style={{ width: size, height: size, display: 'block', lineHeight: 0 }}
    />
  )
}
