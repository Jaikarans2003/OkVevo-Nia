/**
 * Boot-time side-effect module: force-applies the OkVevo-locked desktop prefs
 * before React mounts, so leftover localStorage/config.yaml cannot resurrect
 * hidden settings. Also pins the pet surfaces off on every launch.
 *
 * Layout v2: layout-edit mode is a no-op (listen + force false). Boot reset of
 * the layout tree is deferred via queueMicrotask because policy runs at
 * main.tsx before the default tree is declared in controller.
 *
 * Layout v4: sessions zone must not stay minimized (collapse → un-minimise + close sidebar).
 */
import { setTerminalTakeover } from '@/app/right-sidebar/store'
import { $layoutEditMode } from '@/components/pane-shell/edit-mode'
import { findGroupOfPane, type LayoutNode } from '@/components/pane-shell/tree/model'
import {
  $layoutTree,
  hasDeclaredDefaultTree,
  resetLayoutTree,
  restoreTreePane
} from '@/components/pane-shell/tree/store'
import { setFileBrowserOpen, setSidebarOpen } from '@/store/layout'
import { $petInfo, setPetInfo } from '@/store/pet'
import { $petGallery } from '@/store/pet-gallery'

import { applyLockedDesktopPrefs } from './settings-ui-policy'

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

applyLockedDesktopPrefs()

const disposeSessionsGuard = installSessionsCollapseGuard()

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    disposeSessionsGuard()
  })
}

$layoutEditMode.listen(value => {
  if (value) {
    $layoutEditMode.set(false)
  }
})

// Policy at main.tsx:22 runs before declareDefaultTree in controller — defer
// so hasDeclaredDefaultTree() sees the production default.
queueMicrotask(() => {
  if (hasDeclaredDefaultTree()) {
    resetLayoutTree()
    // F5: match applyLockedDesktopPrefs — right panel + terminal stay closed after boot reset.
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
