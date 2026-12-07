import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { describe, expect, it } from 'vitest'

import { memberStatusText, type RoomStatusLabels } from '@/plugins/hermes-bots/group-room-ui'

import { plainToolLabel } from './tool-labels'

const here = dirname(fileURLToPath(import.meta.url))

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

  it('G14 plainToolLabel covers Bots working-tool ids (Sessions parity)', () => {
    expect(plainToolLabel('web_search')).toBe('Searched the web')
    expect(plainToolLabel('execute_code')).toBe('Ran a command')
  })

  it('upstream memberStatusText stays wire-id until Hermes adopts titleCaseTool (Needs Karan hook)', () => {
    // Zero-Hermes: do not require plugins/hermes-bots/group-room-ui.tsx to contain OkVevo helpers.
    expect(
      memberStatusText({ kind: 'working', tool: 'web_search', elapsedS: 12 }, labels)
    ).toBe('web_search · 12s')
    expect(memberStatusText({ kind: 'failed', reason: 'rate_limited' }, labels)).toBe('failed · rate_limited')
  })
})
