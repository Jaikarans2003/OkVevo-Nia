/**
 * Boot-time side-effect module: force-applies the OkVevo-locked desktop prefs
 * before React mounts, so leftover localStorage/config.yaml cannot resurrect
 * hidden settings. Also pins the pet surfaces off on every launch.
 *
 * Layout v2: layout-edit mode is a no-op (listen + force false). Boot reset of
 * the layout tree is deferred via queueMicrotask because policy runs at
 * main.tsx before the default tree is declared in controller.
 */
import { $layoutEditMode } from '@/components/pane-shell/edit-mode'
import { hasDeclaredDefaultTree, resetLayoutTree } from '@/components/pane-shell/tree/store'
import { $petInfo, setPetInfo } from '@/store/pet'
import { $petGallery } from '@/store/pet-gallery'

import { applyLockedDesktopPrefs } from './settings-ui-policy'

applyLockedDesktopPrefs()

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
