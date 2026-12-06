import { describe, expect, it } from 'vitest'

import { filterOkvevoMessagingPlatforms, OKVEVO_MESSAGING_ALLOWLIST } from './messaging'

describe('messaging allowlist (G6)', () => {
  it('exports the exact customer channel ids', () => {
    expect([...OKVEVO_MESSAGING_ALLOWLIST]).toEqual([
      'telegram',
      'whatsapp',
      'whatsapp_cloud',
      'email',
      'slack',
      'discord',
      'teams',
      'api_server'
    ])
  })

  it('filters to allowlisted platforms that are enabled or configured', () => {
    const filtered = filterOkvevoMessagingPlatforms([
      { id: 'telegram', name: 'Telegram', enabled: true, configured: true },
      { id: 'matrix', name: 'Matrix', enabled: true, configured: true },
      { id: 'slack', name: 'Slack', enabled: false, configured: false }
    ] as never)

    expect(filtered.map(p => p.id)).toEqual(['telegram'])
  })
})