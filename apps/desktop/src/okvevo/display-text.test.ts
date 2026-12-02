import { describe, expect, it } from 'vitest'

import { displayText, displayToolLabel, OKVEVO_DATA_LABEL } from './display-text'

describe('P8.6 display sanitizer (PROMPT §5)', () => {
  it('maps Mac ~/.hermes and /Users/…/.hermes paths to OkVevo data', () => {
    expect(displayText('~/.hermes')).toBe(OKVEVO_DATA_LABEL)
    expect(displayText('~/.hermes/config.yaml')).toBe('OkVevo data/config.yaml')
    expect(displayText('/Users/demo/.hermes/config.yaml')).toBe('OkVevo data/config.yaml')
    expect(displayText('/Users/demo/.hermes/profiles/coder/sessions')).toBe(
      'OkVevo data/profiles/coder/sessions'
    )
    expect(displayText('Wrote /Users/demo/.hermes/plans/x.md')).toBe(
      'Wrote OkVevo data/plans/x.md'
    )
  })

  it('maps Windows LocalAppData\\hermes (platform default) paths', () => {
    expect(displayText('C:\\Users\\demo\\AppData\\Local\\hermes')).toBe(OKVEVO_DATA_LABEL)
    expect(displayText('C:\\Users\\demo\\AppData\\Local\\hermes\\config.yaml')).toBe(
      'OkVevo data/config.yaml'
    )
    expect(displayText('C:/Users/demo/AppData/Local/hermes/sessions')).toBe(
      'OkVevo data/sessions'
    )
    expect(displayText('%LOCALAPPDATA%\\hermes\\config.yaml')).toBe('OkVevo data/config.yaml')
    expect(displayText('%LOCALAPPDATA%/hermes')).toBe(OKVEVO_DATA_LABEL)
  })

  it('maps Windows C:\\Users\\…\\.hermes (HERMES_HOME / e2e spelling)', () => {
    expect(displayText("C:\\Users\\demo\\.hermes\\config.yaml")).toBe('OkVevo data/config.yaml')
    expect(displayText('C:/Users/demo/.hermes/config.yaml')).toBe('OkVevo data/config.yaml')
  })

  it('maps Linux /home/…/.hermes and bare .hermes leftovers', () => {
    // Trailing CLI basename is still user-visible → brand pass maps it too.
    expect(displayText('/home/demo/.hermes/bin/hermes')).toBe('OkVevo data/bin/OkVevo')
    expect(displayText('under .hermes today')).toBe('under OkVevo data today')
    expect(displayText('~/checkout/.hermes/bin/hermes')).toBe('~/checkout/OkVevo data/bin/OkVevo')
    expect(displayText('Source + hermes desktop')).toBe('Source + OkVevo desktop')
    expect(displayText('hermes_cli.source_check')).toBe('okvevo_cli.source_check')
  })

  it('maps an explicit runtime dataHome (custom HERMES_HOME)', () => {
    expect(
      displayText('/opt/custom/root/config.yaml', { dataHome: '/opt/custom/root' })
    ).toBe('OkVevo data/config.yaml')
    expect(
      displayText('D:\\OkVevoHome\\sessions', { dataHome: 'D:\\OkVevoHome' })
    ).toBe('OkVevo data/sessions')
  })

  it('leaves unrelated paths alone', () => {
    expect(displayText('/var/log/system.log')).toBe('/var/log/system.log')
    expect(displayText('/Users/demo/projects/app/src')).toBe('/Users/demo/projects/app/src')
    expect(displayText('C:\\Users\\demo\\Documents\\notes.txt')).toBe(
      'C:\\Users\\demo\\Documents\\notes.txt'
    )
  })

  it('maps internal tool names to friendly labels', () => {
    expect(displayToolLabel('web_search')).toBe('Search')
    expect(displayToolLabel('execute_code')).toBe('Execute Code')
    expect(displayToolLabel('browser_navigate')).toBe('Navigate')
    expect(displayToolLabel('read_file')).toBe('Read File')
    expect(displayToolLabel('terminal')).toBe('Terminal')
  })

  it('maps stray Hermes/Nous and HERMES_* without touching @hermes', () => {
    expect(displayText('Built on Hermes Agent by Nous Research')).toBe(
      'Built on OkVevo by OkVevo'
    )
    expect(displayText('Update Hermes')).toBe('Update OkVevo')
    expect(displayText('hermes-agent docs')).toBe('OkVevo docs')
    expect(displayText('ares-3009.agents.nousresearch.com')).toBe('ares-3009.agents.okvevo.com')
    expect(displayText('HERMES_HOME unset; check HERMES_API_KEY')).toBe(
      'OkVevo data unset; check OKVEVO_API_KEY'
    )
    expect(displayText('ping @hermes please')).toBe('ping @hermes please')
  })

  it('is display-only: empty/null safe and idempotent on already-clean text', () => {
    expect(displayText(null)).toBe('')
    expect(displayText(undefined)).toBe('')
    expect(displayText('')).toBe('')
    expect(displayText('OkVevo data/config.yaml')).toBe('OkVevo data/config.yaml')
    expect(displayText('Hello OkVevo')).toBe('Hello OkVevo')
  })
})
