import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { describe, expect, it } from 'vitest'

const here = dirname(fileURLToPath(import.meta.url))
const srcRoot = join(here, '..')

describe('P5.9 model menu chrome', () => {
  it('model + effort pills use OkVevo tokens and raw radius-sm', () => {
    const pill = readFileSync(join(srcRoot, 'app/chat/composer/model-pill.tsx'), 'utf8')
    const effort = readFileSync(join(srcRoot, 'app/chat/composer/reasoning-pill.tsx'), 'utf8')
    expect(pill).toContain('--okvevo-radius-sm')
    expect(pill).toContain('--okvevo-text-tertiary')
    expect(pill).toContain('okvevo-model-menu')
    expect(pill).toContain("data-slot=\"model-menu\"")
    expect(pill).not.toContain('hover:bg-(--chrome-action-hover)')
    expect(effort).toContain('--okvevo-radius-sm')
    expect(effort).toContain('okvevo-model-menu')
  })

  it('okvevo.css bridges --ui-* inside .okvevo-model-menu', () => {
    const css = readFileSync(join(here, 'okvevo.css'), 'utf8')
    expect(css).toContain('.okvevo-model-menu')
    expect(css).toContain('--ui-accent: var(--okvevo-accent)')
    expect(css).toContain('--ui-green: var(--okvevo-state-success)')
  })
})
