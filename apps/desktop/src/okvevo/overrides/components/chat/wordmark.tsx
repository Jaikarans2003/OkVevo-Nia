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
  fitMin: _fitMin,
  text,
  width = 'calc(100% - 1rem)'
}: {
  className?: string
  /** Kept for API compat; Layout v3 F9 uses a fixed heading size (no fit-text clip). */
  fitMin?: string
  text: string
  /** How much of the column the lettering spans. */
  width?: string
}) {
  void _fitMin
  return (
    <p
      aria-label={text}
      className={cn(
        'wordmark mx-auto text-[length:var(--okvevo-type-display,1.75rem)] font-medium leading-tight tracking-[-0.02em] text-(--okvevo-text-primary)',
        className
      )}
      style={{ width } as CSSProperties}
    >
      <span>
        <span>{text}</span>
      </span>
      <span aria-hidden="true">{text}</span>
    </p>
  )
}
