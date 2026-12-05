import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { describe, expect, it } from 'vitest'

const here = dirname(fileURLToPath(import.meta.url))
const srcRoot = join(here, '..')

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

  it('group mention popover and chips expose slots', () => {
    const parts = readFileSync(join(srcRoot, 'plugins/hermes-bots/group-chat-parts.tsx'), 'utf8')
    expect(parts).toContain('data-slot="bots-mention-typeahead"')
    expect(parts).toContain('data-slot="bots-mention-option"')
    expect(parts).not.toContain('max-h-48')

    const chips = readFileSync(join(srcRoot, 'plugins/hermes-bots/group-mention-text.tsx'), 'utf8')
    expect(chips).toContain('data-slot="bots-mention-chip"')
  })

  it('composer completion drawer tags @ trigger for CSS', () => {
    const drawer = readFileSync(join(srcRoot, 'app/chat/composer/completion-drawer.tsx'), 'utf8')
    expect(drawer).toContain('data-composer-trigger={char}')
    expect(drawer).toContain('data-slot="composer-completion-drawer"')
  })
})
