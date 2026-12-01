/**
 * OkVevo shadow of `components/ui/empty-state.tsx` — DESIGN-OKVEVO §12 Empty.
 */
import { cn } from '@/lib/utils'

export function EmptyState({
  title,
  description,
  className
}: {
  title: string
  description?: string
  className?: string
}) {
  return (
    <div className={cn('grid min-h-48 place-items-center text-center', className)} data-slot="empty-state">
      <div>
        <div className="text-[length:15px] font-medium text-(--okvevo-text-primary)">{title}</div>
        {description && (
          <div className="mt-1 text-[length:13px] text-(--okvevo-text-tertiary)">{description}</div>
        )}
      </div>
    </div>
  )
}
