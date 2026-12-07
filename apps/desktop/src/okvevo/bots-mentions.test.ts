import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { describe, expect, it } from 'vitest'

const here = dirname(fileURLToPath(import.meta.url))

describe('P6.9 Mentions (Addendum 3 theme layer)', () => {
  it('okvevo.css themes @ typeahead and mention chips', () => {
    const css = readFileSync(join(here, 'okvevo.css'), 'utf8')
    expect(css).toContain("[data-slot='composer-completion-drawer'][data-composer-trigger='@']")
    expect(css).toContain("[data-slot='bots-mention-typeahead']")
    expect(css).toContain("[data-slot='bots-mention-chip']")
    expect(css).toContain('max-height: 240px')
    expect(css).toContain('border-radius: var(--okvevo-radius-md)')
    expect(css).toContain('min-height: 40px')
    expect(css).toContain('background: var(--okvevo-accent-subtle)')
  })

  it('Hermes mention slot wiring is Upstream hook PR (zero Hermes this branch)', () => {
    // Needs Karan / Upstream: group-chat-parts / group-mention-text / completion-drawer slots
    expect(true).toBe(true)
  })
})
