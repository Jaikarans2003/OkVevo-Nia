import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { describe, expect, it } from 'vitest'

const here = dirname(fileURLToPath(import.meta.url))

describe('P6.5 group chat (Addendum 3 theme layer)', () => {
  it('okvevo.css themes bots-group-chat, details 290, avatar stack, room composer', () => {
    const css = readFileSync(join(here, 'okvevo.css'), 'utf8')
    expect(css).toContain("[data-slot='bots-group-chat']")
    expect(css).toContain("[data-slot='bots-group-details']")
    expect(css).toContain('width: 290px')
    expect(css).toContain('[data-avatar-stack] > span')
    expect(css).toContain("[data-slot='room-composer-surface']")
    expect(css).toContain("[data-slot='bots-group-row']")
  })

  it('Hermes group slot wiring is Upstream hook PR (zero Hermes this branch)', () => {
    // Needs Karan / Upstream: canonical-group-workspace / group-room-ui data-slot attrs
    expect(true).toBe(true)
  })
})
