import { describe, expect, it } from 'vitest'

import { botAppearance } from './avatar'

/** Brand orange SoT: brand/nia.json palette.orange. */
const OKVEVO_BRAND_ORANGE = '#ff6d1f'

describe('OkVevo default agent color', () => {
  it('uses brand orange for the uncustomized default profile', () => {
    expect(botAppearance('default', null)).toEqual({
      shape: 'squircle',
      color: OKVEVO_BRAND_ORANGE,
      image: null
    })
  })

  it('keeps an explicit user color customization', () => {
    expect(botAppearance('default', { color: '#8b5cf6', custom: true, shape: 'circle' }).color).toBe('#8b5cf6')
  })
})
