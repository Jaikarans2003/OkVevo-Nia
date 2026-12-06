import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { describe, expect, it } from 'vitest'

const here = dirname(fileURLToPath(import.meta.url))
const srcRoot = join(here, '..')

describe('P5.10 statusbar chrome (Addendum 3 theme layer)', () => {
  it('StatusbarControls keeps data-slot=statusbar for CSS bridge', () => {
    const src = readFileSync(join(srcRoot, 'app/shell/statusbar-controls.tsx'), 'utf8')
    expect(src).toContain('data-slot="statusbar"')
  })

  it('okvevo.css bridges statusbar --ui-* tokens', () => {
    const css = readFileSync(join(here, 'okvevo.css'), 'utf8')
    expect(css).toContain("[data-slot='statusbar']")
    expect(css).toContain('.okvevo-statusbar-menu')
    expect(css).toContain('--chrome-action-hover: var(--okvevo-surface-hover)')
  })

  it('G3 CSS keeps approval and version slots visible in the bar', () => {
    const css = readFileSync(join(here, 'okvevo.css'), 'utf8')
    expect(css).toContain("[data-slot='statusbar'] > div > *:has(button[aria-haspopup='menu'])")
    expect(css).toContain("[data-slot='statusbar'] > div > *:has(button .size-3)")
  })
})
