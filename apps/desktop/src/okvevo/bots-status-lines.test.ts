import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { describe, expect, it } from 'vitest'

import { memberStatusText, type RoomStatusLabels } from '@/plugins/hermes-bots/group-room-ui'

const here = dirname(fileURLToPath(import.meta.url))
const srcRoot = join(here, '..')

const labels = {
  statusWorking: 'working',
  statusStalled: 'no progress for {time}',
  memberQueued: 'queued',
  statusReplied: 'replied',
  statusPassed: 'passed',
  statusFailed: 'failed',
  statusCancelled: 'cancelled',
  statusUnavailable: 'unavailable',
  statusIdle: 'idle',
  roundOf: 'Round {n} of {max}',
  round: 'Round {n}',
  cycleWorking: 'Working: {names}',
  cycleSettled: 'Settled',
  cycleBounded: 'Bounded',
  cycleMessageCap: 'Message cap',
  cycleStopped: 'Stopped',
  typing: '{name} is working…',
  typingTool: '{name} is running {tool}…'
} as RoomStatusLabels

describe('P8.8 polished status lines on every Bots surface', () => {
  it('okvevo.css themes composer-status-stack, status-row, and bots-status-line', () => {
    const css = readFileSync(join(here, 'okvevo.css'), 'utf8')

    expect(css).toContain("[data-slot='composer-status-stack']")
    expect(css).toContain("[data-slot='status-row']")
    expect(css).toContain("[data-slot='bots-status-line']")
    expect(css).toContain('min-height: 28px')
    expect(css).toContain('var(--okvevo-radius-xs)')
    expect(css).toContain('var(--okvevo-type-ui)')
  })

  it('group room status surfaces share bots-status-line; hold keeps release hint', () => {
    const room = readFileSync(join(srcRoot, 'plugins/hermes-bots/group-room-ui.tsx'), 'utf8')
    const hold = readFileSync(join(srcRoot, 'plugins/hermes-bots/group-hold-status.tsx'), 'utf8')

    expect(room).toContain('data-slot="bots-status-line"')
    expect(room).toContain('titleCaseTool')
    expect(hold).toContain('data-slot="bots-status-line"')
    expect(hold).toContain('data-bots-status="hold"')
  })

  it('1:1 bots keep Sessions tool-block + composer status stack slots', () => {
    const stack = readFileSync(join(srcRoot, 'app/chat/composer/status-stack/index.tsx'), 'utf8')
    const row = readFileSync(join(srcRoot, 'components/chat/status-row.tsx'), 'utf8')
    const tool = readFileSync(join(srcRoot, 'components/assistant-ui/tool/fallback.tsx'), 'utf8')

    expect(stack).toContain('data-slot="composer-status-stack"')
    expect(row).toContain('data-slot="status-row"')
    expect(tool).toContain('data-slot="tool-block"')
  })

  it('memberStatusText uses friendly tool labels like Sessions tool rows', () => {
    expect(
      memberStatusText({ kind: 'working', tool: 'web_search', elapsedS: 12 }, labels)
    ).toBe('Search · 12s')
    expect(
      memberStatusText({ kind: 'working', tool: 'execute_code', elapsedS: 3 }, labels)
    ).toBe('Execute Code · 3s')
    expect(memberStatusText({ kind: 'failed', reason: 'Hermes timeout' }, labels)).toBe(
      'failed · OkVevo timeout'
    )
    expect(
      memberStatusText({ kind: 'failed', reason: 'wrote ~/.hermes/config.yaml' }, labels)
    ).toBe('failed · wrote OkVevo data/config.yaml')
  })
})
