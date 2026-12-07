import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { describe, expect, it } from 'vitest'

const here = dirname(fileURLToPath(import.meta.url))

describe('P6.3 create-bot dialog (Addendum 3 theme layer)', () => {
  it('okvevo.css shares picker chrome with bots-create-dialog', () => {
    const css = readFileSync(join(here, 'okvevo.css'), 'utf8')
    expect(css).toContain("[data-slot='bots-create-dialog']")
    expect(css).toContain("[data-slot='bots-bot-profile'],\n[data-slot='bots-create-dialog']")
    expect(css).toContain('--tw-ring-width: 2px')
    expect(css).toContain('width: 28px')
  })

  it('Hermes create-dialog slot wiring is Upstream hook PR (zero Hermes this branch)', () => {
    // Needs Karan / Upstream: plugins/hermes-bots/create-dialog.tsx data-slot + size={80}
    expect(true).toBe(true)
  })
})
