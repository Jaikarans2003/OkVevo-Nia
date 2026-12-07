/**
 * OkVevo shadow of `app/shell/statusbar-controls.tsx` — hide Command Center
 * from the product statusbar (lockedVisible defeats OKVEVO_STATUSBAR_HIDDEN).
 */
import * as Upstream from '@upstream/app/shell/statusbar-controls'
import type { ComponentProps } from 'react'

// Assign (not `export { X } from`) — avoids Rolldown CIRCULAR_REEXPORT when
// this file shadows `@/app/shell/statusbar-controls`.
export const StatusbarMenuCloseContext = Upstream.StatusbarMenuCloseContext

type Props = ComponentProps<typeof Upstream.StatusbarControls>

export function StatusbarControls({ leftItems = [], items = [], ...props }: Props) {
  return (
    <Upstream.StatusbarControls
      {...props}
      items={items.filter(item => item.id !== 'command-center')}
      leftItems={leftItems.filter(item => item.id !== 'command-center')}
    />
  )
}
