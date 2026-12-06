/**
 * Boot-time side-effect module: force-applies the OkVevo-locked desktop prefs
 * before React mounts, so leftover localStorage/config.yaml cannot resurrect
 * hidden settings. Also pins the pet surfaces off on every launch.
 *
 * Layout v2: layout-edit mode is a no-op (listen + force false). Boot reset of
 * the layout tree is deferred via queueMicrotask because policy runs at
 * main.tsx before the default tree is declared in controller.
 *
 * Layout v4: sessions zone must not stay minimized; side-pane accordion.
 */
import { setTerminalTakeover } from '@/app/right-sidebar/store'
import { $layoutEditMode } from '@/components/pane-shell/edit-mode'
import { findGroupOfPane, type LayoutNode } from '@/components/pane-shell/tree/model'
import {
  $layoutTree,
  $paneVisible,
  collapseTreePane,
  hasDeclaredDefaultTree,
  resetLayoutTree,
  restoreTreePane
} from '@/components/pane-shell/tree/store'
import { setFileBrowserOpen, setSidebarOpen } from '@/store/layout'
import { $petInfo, setPetInfo } from '@/store/pet'
import { $petGallery } from '@/store/pet-gallery'

import { applyLockedDesktopPrefs } from './settings-ui-policy'

const SIDE_ACCORDION_PANES = ['hermes-bots:routines', 'files', 'terminal'] as const

function sessionsZoneMinimized(tree: LayoutNode | null): boolean {
  if (!tree) {
    return false
  }

  return Boolean(findGroupOfPane(tree, 'sessions')?.minimized)
}

function installSessionsCollapseGuard(): () => void {
  let prior = sessionsZoneMinimized($layoutTree.get())
  let reentrant = false

  const unsub = $layoutTree.listen(tree => {
    if (reentrant) {
      return
    }

    const next = sessionsZoneMinimized(tree)

    if (next === prior) {
      return
    }

    prior = next

    if (!next) {
      return
    }

    reentrant = true

    try {
      restoreTreePane('sessions')
      setSidebarOpen(false)
      prior = sessionsZoneMinimized($layoutTree.get())
    } finally {
      reentrant = false
    }
  })

  return unsub
}

function installSidePaneAccordion(): () => void {
  const stores = SIDE_ACCORDION_PANES.map(id => $paneVisible(id))
  const prior = new Map<string, boolean>(SIDE_ACCORDION_PANES.map((id, i) => [id, stores[i]!.get()]))
  let reentrant = false

  const sync = () => {
    if (reentrant) {
      return
    }

    let opened: string | null = null

    for (const id of SIDE_ACCORDION_PANES) {
      const visible = $paneVisible(id).get()
      const was = prior.get(id) ?? false

      if (visible && !was) {
        opened = id
      }

      prior.set(id, visible)
    }

    if (!opened) {
      return
    }

    reentrant = true

    try {
      for (const id of SIDE_ACCORDION_PANES) {
        if (id !== opened && $paneVisible(id).get()) {
          collapseTreePane(id)
          prior.set(id, false)
        }
      }
    } finally {
      reentrant = false
    }
  }

  const unsubs = stores.map(store => store.listen(sync))

  return () => {
    for (const off of unsubs) {
      off()
    }
  }
}

applyLockedDesktopPrefs()

const disposeSessionsGuard = installSessionsCollapseGuard()
const disposeAccordion = installSidePaneAccordion()

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    disposeSessionsGuard()
    disposeAccordion()
  })
}

$layoutEditMode.listen(value => {
  if (value) {
    $layoutEditMode.set(false)
  }
})

queueMicrotask(() => {
  if (hasDeclaredDefaultTree()) {
    resetLayoutTree()
    setFileBrowserOpen(false)
    setTerminalTakeover(false)
  }
})

$petGallery.listen(gallery => {
  if (gallery?.enabled) {
    $petGallery.set({ ...gallery, enabled: false })
  }
})

$petInfo.listen(info => {
  if (info.enabled) {
    setPetInfo({ enabled: false })
  }
})
