/**
 * OkVevo shadow of `app/shell/statusbar-controls.tsx` — hide Command Center
 * from the product statusbar (lockedVisible defeats OKVEVO_STATUSBAR_HIDDEN).
 */
import {
  StatusbarMenuCloseContext,
  StatusbarControls as UpstreamStatusbarControls
} from '@upstream/app/shell/statusbar-controls'
import type { ComponentProps } from 'react'

export { StatusbarMenuCloseContext }

type Props = ComponentProps<typeof UpstreamStatusbarControls>

export function StatusbarControls({ leftItems = [], items = [], ...props }: Props) {
  return (
    <UpstreamStatusbarControls
      {...props}
      items={items.filter(item => item.id !== 'command-center')}
      leftItems={leftItems.filter(item => item.id !== 'command-center')}
    />
  )
}
