/**
 * OkVevo shadow of `app/page-search-shell.tsx` — stamp page data-slots so
 * okvevo.css can elevate Messaging / Artifacts like chat + Capabilities.
 */
import { PageSearchShell as UpstreamPageSearchShell } from '@upstream/app/page-search-shell'
import { useLocation } from 'react-router'

type ShellProps = Parameters<typeof UpstreamPageSearchShell>[0]

function slotForPath(pathname: string): string | undefined {
  if (pathname.startsWith('/messaging')) {
    return 'messaging-page'
  }

  if (pathname.startsWith('/artifacts')) {
    return 'artifacts-page'
  }

  if (pathname.startsWith('/capabilities')) {
    return 'capabilities-page'
  }

  return undefined
}

export function PageSearchShell(props: ShellProps) {
  const { pathname } = useLocation()
  const routedSlot = slotForPath(pathname)
  const dataSlot = (props as { 'data-slot'?: string })['data-slot'] ?? routedSlot

  return <UpstreamPageSearchShell {...props} data-slot={dataSlot} />
}
