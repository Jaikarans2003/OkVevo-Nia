import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { describe, expect, it } from 'vitest'

const css = readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'okvevo.css'), 'utf8')

describe('okvevo.css v4 polish', () => {
  it('G3 keeps only approval menu and version chip in the statusbar', () => {
    expect(css).toContain("[data-slot='statusbar'] > div > *:has(button[aria-haspopup='menu'])")
    expect(css).toContain("[data-slot='statusbar'] > div > *:has(button .size-3)")
    expect(css).toMatch(/\[data-slot='statusbar'\] > div > \*\s*\{[^}]*display:\s*none/s)
  })

  it('G4 exposes pane minimise chevrons and chat floor clearance', () => {
    expect(css).toContain('[data-tree-group] button[aria-label]')
    expect(css).toContain('opacity: 1 !important')
    expect(css).toContain("[data-pane-split]:has([data-session-anchor='workspace'])")
    expect(css).toContain('min-height: 64px')
  })

  it('B pins composer radius and max-height var', () => {
    expect(css).toMatch(/\[data-slot='composer-root'\][^{]*\{[^}]*border-radius:\s*22px/s)
    expect(css).toContain('--composer-input-max-height: min(50vh, 24rem)')
  })

  it('G5 elevates capabilities page like workspace card', () => {
    expect(css).toMatch(
      /\[data-slot='capabilities-page'\]\s*\{[^}]*box-shadow:\s*var\(--okvevo-shadow-overlay\)/s
    )
  })

  it('G10 restyles sidebar label dither glyphs', () => {
    expect(css).toContain('border-radius: 50%')
    expect(css).toContain('background-image: none !important')
  })

  it('G11 hides About version rows after company + version', () => {
    expect(css).toContain('#setting-field-about\\\\.updates ~ dl.grid > div:nth-child(n + 3)')
  })
})