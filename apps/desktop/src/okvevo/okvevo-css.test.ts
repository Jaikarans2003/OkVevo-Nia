import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { describe, expect, it } from 'vitest'

const here = dirname(fileURLToPath(import.meta.url))
const css = readFileSync(join(here, 'okvevo.css'), 'utf8')
const main = readFileSync(join(here, '../main.tsx'), 'utf8')

describe('okvevo.css', () => {
  it('defines the DESIGN accent and surface tokens', () => {
    expect(css).toContain('--okvevo-accent: #ff6d1f')
    expect(css).toContain('--okvevo-surface-canvas: #2b2b2b')
    expect(css).toContain('--okvevo-radius-lg: 16px')
  })

  it('bundles Ubuntu @font-face from local woff2', () => {
    expect(css).toContain("font-family: 'Ubuntu'")
    expect(css).toContain("font-family: 'Ubuntu Mono'")
    expect(css).toContain("url('./fonts/Ubuntu-Regular.woff2')")
    expect(css).toContain("url('./fonts/UbuntuMono-Regular.woff2')")
    expect(css).toContain('--okvevo-font-sans: \'Ubuntu\'')
  })


  it('is imported in main.tsx immediately after styles.css', () => {
    const styles = main.indexOf("import './styles.css'")
    const okvevo = main.indexOf("import './okvevo/okvevo.css'")
    expect(styles).toBeGreaterThanOrEqual(0)
    expect(okvevo).toBeGreaterThan(styles)
    const between = main.slice(styles + "import './styles.css'".length, okvevo)
    expect(between).not.toMatch(/\bimport\b/)
  })
})

