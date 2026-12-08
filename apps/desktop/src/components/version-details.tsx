import type { ReactNode } from 'react'

import type { DesktopVersionInfo } from '@/global'
import { useI18n } from '@/i18n'
import { shortVersion } from '@/lib/version-label'

/**
 * User-facing version panel (About settings + updates overlay).
 * Shows company + app version only — build provenance stays out of the UI.
 */
export function VersionDetails({
  version
}: {
  version: DesktopVersionInfo
  /** Accepted for call-site compatibility; unused (channel row is hidden). */
  channelAction?: ReactNode
}) {
  const { t } = useI18n()
  const u = t.updates

  return (
    <dl className="grid gap-2 rounded-lg border border-border/70 bg-muted/20 px-3 py-3 text-sm">
      <div className="flex justify-between gap-4">
        <dt className="text-muted-foreground">Company</dt>
        <dd>OkVevo by Azonova Technologies Pvt Ltd</dd>
      </div>
      <div className="flex justify-between gap-4">
        <dt className="text-muted-foreground">{u.versionDetailsVersion}</dt>
        <dd>
          {version.appVersion ? `v${shortVersion(version.appVersion)}` : u.versionUnavailable}
          {version.dirty && <span className="text-warning"> (!)</span>}
        </dd>
      </div>
    </dl>
  )
}
