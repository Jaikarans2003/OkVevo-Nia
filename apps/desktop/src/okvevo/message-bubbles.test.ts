import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { describe, expect, it } from 'vitest'

const here = dirname(fileURLToPath(import.meta.url))
const srcRoot = join(here, '..')

describe('P5.7 message bubbles', () => {
  it('USER_BUBBLE_BASE_CLASS omits Tailwind rounded-* (scalar trap)', () => {
    const src = readFileSync(join(srcRoot, 'components/assistant-ui/thread/user-message.tsx'), 'utf8')
    const match = src.match(/export const USER_BUBBLE_BASE_CLASS =\s*\n?\s*'([^']+)'/)
    expect(match?.[1]).toBeTruthy()
    expect(match![1]).not.toMatch(/\brounded-/)
    expect(match![1]).toContain('composer-human-message')
    expect(match![1]).toContain('px-3.5')
  })
})
