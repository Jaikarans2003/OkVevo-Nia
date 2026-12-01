/**
 * OkVevo shadow of `components/chat/wordmark.tsx` — empty-chat / bot-empty
 * display lettering (DESIGN-OKVEVO type-display + OkVevo text tokens).
 */
import type { CSSProperties } from 'react'

import { cn } from '@/lib/utils'

/**
 * Oversized Ubuntu lettering for an empty chat. Doubled children stay
 * load-bearing for `.fit-text` (visible span + aria-hidden width twin).
 */
export function Wordmark({
  className,
  fitMin = '2.75rem',
  text,
  width = 'calc(100% - 1rem)'
}: {
  className?: string
  /** Floor for the fitted font size, as a CSS length. */
  fitMin?: string
  text: string
  /** How much of the column the lettering spans. */
  width?: string
}) {
  return (
    <p
      aria-label={text}
      className={cn(
        'wordmark fit-text mx-auto font-medium tracking-[-0.02em] text-(--okvevo-text-primary)',
        className
      )}
      style={{ '--fit-min': fitMin, width } as CSSProperties}
    >
      <span>
        <span>{text}</span>
      </span>
      <span aria-hidden="true">{text}</span>
    </p>
  )
}
