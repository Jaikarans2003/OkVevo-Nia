/**
 * Layout v2 smoke — radii / strip / reduced-motion still / sash tokens.
 *
 * Full visual judge runs separately. This gate catches regressions that
 * unit CSS tests cannot see (Playwright DOM + reducedMotion).
 *
 *   npm run build
 *   HERMES_E2E_PYTHON=<repo>/.venv/bin/python npx playwright test e2e/okvevo/layout-v2.spec.ts
 */
import type { Page } from '@playwright/test'

import { type MockBackendFixture, setupMockBackend, waitForAppReady } from '../fixtures'
import { expect, test } from '../test'

async function withMock(run: (page: Page) => Promise<void>): Promise<void> {
  let fx: MockBackendFixture | null = null

  process.env.OKVEVO_BUILD_CHANNEL = 'internal'

  try {
    fx = await setupMockBackend({ extraConfig: 'approvals:\n  mode: manual\n' })
    delete process.env.OKVEVO_BUILD_CHANNEL
    await waitForAppReady(fx, 120_000)
    await run(fx.page)
  } finally {
    delete process.env.OKVEVO_BUILD_CHANNEL
    await fx?.cleanup()
  }
}

test.describe('Layout v2', () => {
  test('main zone has start-edge radii; sash hover is not orange accent', async () => {
    await withMock(async page => {
      await page.waitForTimeout(500)

      const main = page.locator('[data-tree-group="grp-main"]').first()

      await expect(main).toBeVisible({ timeout: 30_000 })

      const radii = await main.evaluate(el => {
        const s = getComputedStyle(el)

        return {
          startStart: s.borderStartStartRadius,
          endStart: s.borderEndStartRadius,
          sashHover: getComputedStyle(document.documentElement).getPropertyValue('--ui-sash-hover-border').trim()
        }
      })

      expect(radii.startStart).not.toBe('0px')
      expect(radii.endStart).not.toBe('0px')
      expect(radii.sashHover).not.toMatch(/#ff6d1f|#ff6f20/i)
    })
  })

  test('reduced motion serves intro still', async () => {
    await withMock(async page => {
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.waitForTimeout(500)

      const img = page.locator('[data-slot="aui_intro"] img').first()

      if ((await img.count()) === 0) {
        test.skip(true, 'empty intro not on screen (session already has history)')

        return
      }

      await expect
        .poll(async () => img.evaluate(el => (el as HTMLImageElement).currentSrc), { timeout: 10_000 })
        .toMatch(/okvevo-intro-still/i)
    })
  })
})
