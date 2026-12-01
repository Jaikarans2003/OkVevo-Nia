/**
 * Override ↔ upstream type contracts.
 *
 * Add one `ExpectTrue<AssertOverrideContract<…>>` line per file under this
 * folder (mirror path). Visual upstream modules use `@/` (not `@upstream/`,
 * which the import gate forbids for `.tsx`); tsc resolves `@/` to the real file.
 */
import type * as UpstreamIcons from '@upstream/lib/icons'

import type * as UpstreamCombobox from '@/app/settings/combobox-input'
import type * as UpstreamActionStatus from '@/components/ui/action-status'
import type * as UpstreamBadge from '@/components/ui/badge'
import type * as UpstreamButton from '@/components/ui/button'
import type * as UpstreamCardStack from '@/components/ui/card-stack'
import type * as UpstreamCodicon from '@/components/ui/codicon'
import type * as UpstreamCommand from '@/components/ui/command'
import type * as UpstreamConfirmDialog from '@/components/ui/confirm-dialog'
import type * as UpstreamControl from '@/components/ui/control'
import type * as UpstreamDialog from '@/components/ui/dialog'
import type * as UpstreamPortal from '@/components/ui/dialog-portal-context'
import type * as UpstreamDropdownMenu from '@/components/ui/dropdown-menu'
import type * as UpstreamInput from '@/components/ui/input'
import type * as UpstreamKeyboardFirst from '@/components/ui/keyboard-first'
import type * as UpstreamLoader from '@/components/ui/loader'
import type * as UpstreamMenu from '@/components/ui/menu'
import type * as UpstreamPopover from '@/components/ui/popover'
import type * as UpstreamSearchField from '@/components/ui/search-field'
import type * as UpstreamSegmented from '@/components/ui/segmented-control'
import type * as UpstreamSelect from '@/components/ui/select'
import type * as UpstreamSwitch from '@/components/ui/switch'
import type * as UpstreamTextarea from '@/components/ui/textarea'
import type * as UpstreamTooltip from '@/components/ui/tooltip'
import type * as UpstreamTooltipPlacement from '@/components/ui/tooltip-placement'

import type { AssertOverrideContract, ExpectTrue } from '../override-contract'

import type * as OverrideCombobox from './app/settings/combobox-input'
import type * as OverrideActionStatus from './components/ui/action-status'
import type * as OverrideBadge from './components/ui/badge'
import type * as OverrideButton from './components/ui/button'
import type * as OverrideCardStack from './components/ui/card-stack'
import type * as OverrideCodicon from './components/ui/codicon'
import type * as OverrideCommand from './components/ui/command'
import type * as OverrideConfirmDialog from './components/ui/confirm-dialog'
import type * as OverrideControl from './components/ui/control'
import type * as OverrideDialog from './components/ui/dialog'
import type * as OverridePortal from './components/ui/dialog-portal-context'
import type * as OverrideDropdownMenu from './components/ui/dropdown-menu'
import type * as OverrideInput from './components/ui/input'
import type * as OverrideKeyboardFirst from './components/ui/keyboard-first'
import type * as OverrideLoader from './components/ui/loader'
import type * as OverrideMenu from './components/ui/menu'
import type * as OverridePopover from './components/ui/popover'
import type * as OverrideSearchField from './components/ui/search-field'
import type * as OverrideSegmented from './components/ui/segmented-control'
import type * as OverrideSelect from './components/ui/select'
import type * as OverrideSwitch from './components/ui/switch'
import type * as OverrideTextarea from './components/ui/textarea'
import type * as OverrideTooltip from './components/ui/tooltip'
import type * as OverrideTooltipPlacement from './components/ui/tooltip-placement'
import type * as OverrideIcons from './lib/icons'

type _icons = ExpectTrue<AssertOverrideContract<typeof UpstreamIcons, typeof OverrideIcons>>
type _codicon = ExpectTrue<AssertOverrideContract<typeof UpstreamCodicon, typeof OverrideCodicon>>
type _loader = ExpectTrue<AssertOverrideContract<typeof UpstreamLoader, typeof OverrideLoader>>
type _cardStack = ExpectTrue<AssertOverrideContract<typeof UpstreamCardStack, typeof OverrideCardStack>>
type _button = ExpectTrue<AssertOverrideContract<typeof UpstreamButton, typeof OverrideButton>>
type _badge = ExpectTrue<AssertOverrideContract<typeof UpstreamBadge, typeof OverrideBadge>>
type _control = ExpectTrue<AssertOverrideContract<typeof UpstreamControl, typeof OverrideControl>>
type _input = ExpectTrue<AssertOverrideContract<typeof UpstreamInput, typeof OverrideInput>>
type _textarea = ExpectTrue<AssertOverrideContract<typeof UpstreamTextarea, typeof OverrideTextarea>>
type _select = ExpectTrue<AssertOverrideContract<typeof UpstreamSelect, typeof OverrideSelect>>
type _switch = ExpectTrue<AssertOverrideContract<typeof UpstreamSwitch, typeof OverrideSwitch>>
type _segmented = ExpectTrue<AssertOverrideContract<typeof UpstreamSegmented, typeof OverrideSegmented>>
type _search = ExpectTrue<AssertOverrideContract<typeof UpstreamSearchField, typeof OverrideSearchField>>
type _portal = ExpectTrue<AssertOverrideContract<typeof UpstreamPortal, typeof OverridePortal>>
type _combobox = ExpectTrue<AssertOverrideContract<typeof UpstreamCombobox, typeof OverrideCombobox>>
type _menu = ExpectTrue<AssertOverrideContract<typeof UpstreamMenu, typeof OverrideMenu>>
type _dialog = ExpectTrue<AssertOverrideContract<typeof UpstreamDialog, typeof OverrideDialog>>
type _confirm = ExpectTrue<AssertOverrideContract<typeof UpstreamConfirmDialog, typeof OverrideConfirmDialog>>
type _dropdown = ExpectTrue<AssertOverrideContract<typeof UpstreamDropdownMenu, typeof OverrideDropdownMenu>>
type _popover = ExpectTrue<AssertOverrideContract<typeof UpstreamPopover, typeof OverridePopover>>
type _command = ExpectTrue<AssertOverrideContract<typeof UpstreamCommand, typeof OverrideCommand>>
type _tooltip = ExpectTrue<AssertOverrideContract<typeof UpstreamTooltip, typeof OverrideTooltip>>
type _tooltipPlacement = ExpectTrue<
  AssertOverrideContract<typeof UpstreamTooltipPlacement, typeof OverrideTooltipPlacement>
>
type _actionStatus = ExpectTrue<AssertOverrideContract<typeof UpstreamActionStatus, typeof OverrideActionStatus>>
type _keyboardFirst = ExpectTrue<
  AssertOverrideContract<typeof UpstreamKeyboardFirst, typeof OverrideKeyboardFirst>
>

/** Keeps this module in the `tsc` graph. */
export type OverrideContractsReady =
  | _icons
  | _codicon
  | _loader
  | _cardStack
  | _button
  | _badge
  | _control
  | _input
  | _textarea
  | _select
  | _switch
  | _segmented
  | _search
  | _portal
  | _combobox
  | _menu
  | _dialog
  | _confirm
  | _dropdown
  | _popover
  | _command
  | _tooltip
  | _tooltipPlacement
  | _actionStatus
  | _keyboardFirst
