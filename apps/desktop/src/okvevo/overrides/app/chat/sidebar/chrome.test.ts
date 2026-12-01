import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { describe, expect, it } from 'vitest'

import { SIDEBAR_ROW_LABEL, SIDEBAR_ROW_MIN_H } from './row-geometry'

const here = dirname(fileURLToPath(import.meta.url))
/** `apps/desktop/src` from `okvevo/overrides/app/chat/sidebar`. */
const srcRoot = join(here, '../../../../../')

describe('okvevo P5.5 sidebar rail', () => {
  it('row geometry is 28px with OkVevo label tokens', () => {
    expect(SIDEBAR_ROW_MIN_H).toBe('min-h-7')
    expect(SIDEBAR_ROW_LABEL).toContain('--okvevo-text-secondary')
  })

  it('default rail width is 280px (DESIGN §11.1)', () => {
    const layout = readFileSync(join(srcRoot, 'store/layout.ts'), 'utf8')
    expect(layout).toMatch(/export const SIDEBAR_DEFAULT_WIDTH = 280/)
  })

  it('chrome + new-session nav use OkVevo surfaces', () => {
    const chrome = readFileSync(join(srcRoot, 'app/chat/sidebar/chrome.tsx'), 'utf8')
    const index = readFileSync(join(srcRoot, 'app/chat/sidebar/index.tsx'), 'utf8')
    expect(chrome).toContain('--okvevo-surface-hover')
    expect(chrome).not.toContain('--ui-control-hover-background')
    expect(index).toContain('--okvevo-surface-sunken')
    expect(index).toContain("isNewSession && !active && 'bg-(--okvevo-surface-raised)'")
  })
})
