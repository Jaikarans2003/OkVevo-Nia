import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'

import type { DesktopVersionInfo } from '@/global'
import { I18nProvider } from '@/i18n'
import { $updateStatus } from '@/store/updates'

import { VersionDetails } from './version-details'

afterEach((): void => {
  cleanup()
  $updateStatus.set(null)
})

const baseVersion: DesktopVersionInfo = {
  appVersion: '0.19.0',
  electronVersion: '37.0.0',
  hermesRoot: '/tmp/hermes',
  nodeVersion: '22.0.0',
  platform: 'linux'
}

describe('VersionDetails', () => {
  it('shows only company and version to the user', (): void => {
    render(
      <I18nProvider configClient={null} initialLocale="en">
        <VersionDetails
          version={{
            ...baseVersion,
            appVersion: '0.1.37',
            clientVersion: '0.1.37',
            backendVersion: '0.1.37',
            commit: '59ddeef87c4293e55beb71b47d07b7c0657dbdb3',
            source: 'ci',
            branch: 'staging',
            distribution: 'desktop-app',
            hermesRuntime: { type: 'embedded' },
            installId: '9c57c8ea7cc5343b'
          }}
        />
      </I18nProvider>
    )

    expect(screen.getByText('Company')).toBeTruthy()
    expect(screen.getByText('OkVevo by Azonova Technologies Pvt Ltd')).toBeTruthy()
    expect(screen.getByText('Version')).toBeTruthy()
    expect(screen.getByText('v0.1.37')).toBeTruthy()

    for (const hidden of [
      'This device',
      'Connected backend',
      'Commit',
      'Build Origin',
      'Distribution',
      'Runtime',
      'Install ID',
      'Channel',
      '59ddeef87c4293'
    ]) {
      expect(screen.queryByText(hidden)).toBeNull()
    }
  })

  it('still accepts channelAction without rendering a channel row', (): void => {
    $updateStatus.set({ supported: true, mechanism: 'posix-handoff', channel: 'stable' })

    render(
      <I18nProvider configClient={null} initialLocale="en">
        <VersionDetails channelAction={<button type="button">Change</button>} version={baseVersion} />
      </I18nProvider>
    )

    expect(screen.queryByText('Channel')).toBeNull()
    expect(screen.queryByRole('button', { name: 'Change' })).toBeNull()
  })
})
