/**
 * Plain-language tool titles for OkVevo tool cards (G14).
 * Unknown tools stay generic ("Used a tool"); failures use TOOL_FAILED_LABEL in run summaries.
 */

const PLAIN: Record<string, string> = {
  terminal: 'Ran a command',
  execute_code: 'Ran code',
  read_file: 'Read a file',
  search_files: 'Searched files',
  list_files: 'Listed files',
  web_search: 'Searched the web',
  web_extract: 'Read a web page',
  browser_navigate: 'Opened a page',
  edit_file: 'Edited a file',
  write_file: 'Wrote a file',
  patch: 'Patched a file',
  delegate_task: 'Delegated a task',
  vision_analyze: 'Analyzed an image',
  image_generate: 'Generated an image',
  manage_connections: 'Managed a connection',
  manage_catalog: 'Installed from catalog',
  session_search_recall: 'Recalled session memory',
  clarify: 'Asked a question',
  set_theme: 'Changed theme'
}

export const TOOL_FAILED_LABEL = "Didn't work"

export function plainToolLabel(toolName: string): string {
  if (!toolName) {
    return 'Used a tool'
  }

  if (PLAIN[toolName]) {
    return PLAIN[toolName]!
  }

  const normalized = toolName.replace(/^browser_/, '').replace(/^web_/, '')

  if (PLAIN[normalized]) {
    return PLAIN[normalized]!
  }

  // Unknown tool ids stay generic — never leak raw tool names into collapsed chrome.
  return 'Used a tool'
}
