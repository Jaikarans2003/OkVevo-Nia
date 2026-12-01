import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { describe, expect, it } from 'vitest'

const here = dirname(fileURLToPath(import.meta.url))
const srcRoot = join(here, '..')

describe('P5.10 statusbar chrome', () => {
  it('StatusbarControls footer and actions use OkVevo tokens', () => {
    const src = readFileSync(join(srcRoot, 'app/shell/statusbar-controls.tsx'), 'utf8')
    expect(src).toContain("data-slot=\"statusbar\"")
    expect(src).toContain('--okvevo-surface-sunken')
    expect(src).toContain('--okvevo-line-subtle')
    expect(src).toContain('--okvevo-surface-hover')
    expect(src).toContain('okvevo-statusbar-menu')
    expect(src).not.toContain('hover:bg-(--chrome-action-hover)')
  })

  it('okvevo.css bridges statusbar --ui-* tokens', () => {
    const css = readFileSync(join(here, 'okvevo.css'), 'utf8')
    expect(css).toContain("[data-slot='statusbar']")
    expect(css).toContain('.okvevo-statusbar-menu')
    expect(css).toContain('--chrome-action-hover: var(--okvevo-surface-hover)')
  })
})
