import { describe, expect, it } from 'vitest'

import { plainToolLabel, TOOL_FAILED_LABEL } from './tool-labels'

describe('tool-labels (G14)', () => {
  it('maps common tools to plain language', () => {
    expect(plainToolLabel('terminal')).toBe('Ran a command')
    expect(plainToolLabel('web_search')).toBe('Searched the web')
    expect(plainToolLabel('unknown_widget')).toBe('Used a tool')
  })

  it('exposes failed copy', () => {
    expect(TOOL_FAILED_LABEL).toBe("Didn't work")
  })
})