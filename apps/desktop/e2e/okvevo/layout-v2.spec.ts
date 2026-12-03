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

async function ready(page: Page): Promise<void> {
  await waitForAppReady(page)
  await page.waitForTimeout(500)
}

test.describe('Layout v2', () => {
  let mock: MockBackendFixture

  test.beforeAll(async () => {
    mock = await setupMockBackend()
  })

  test.afterAll(async () => {
    await mock?.dispose()
  })

  test('main zone has start-edge radii; sash hover is not orange accent', async () => {
    const { app, page } = await mock.launch()

    try {
      await ready(page)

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
    } finally {
      await app.close()
    }
  })

  test('reduced motion serves intro still', async () => {
    const { app, page } = await mock.launch()

    try {
      await ready(page)
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.waitForTimeout(300)

      const img = page.locator('[data-slot="aui_intro"] img').first()

      if ((await img.count()) === 0) {
        test.skip(true, 'empty intro not on screen (session already has history)')

        return
      }

      await expect
        .poll(async () => img.evaluate(el => (el as HTMLImageElement).currentSrc), { timeout: 10_000 })
        .toMatch(/okvevo-intro-still/i)
    } finally {
      await app.close()
    }
  })
})
