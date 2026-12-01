/**
 * Override ↔ upstream type contracts.
 *
 * Add one `ExpectTrue<AssertOverrideContract<…>>` line per file under this
 * folder (mirror path). Visual upstream modules use `@/` (not `@upstream/`,
 * which the import gate forbids for `.tsx`); tsc resolves `@/` to the real file.
 */
import type * as UpstreamIcons from '@upstream/lib/icons'

import type * as UpstreamCodicon from '@/components/ui/codicon'

import type { AssertOverrideContract, ExpectTrue } from '../override-contract'

import type * as OverrideCodicon from './components/ui/codicon'
import type * as OverrideIcons from './lib/icons'

type _icons = ExpectTrue<AssertOverrideContract<typeof UpstreamIcons, typeof OverrideIcons>>
type _codicon = ExpectTrue<AssertOverrideContract<typeof UpstreamCodicon, typeof OverrideCodicon>>

/** Keeps this module in the `tsc` graph. */
export type OverrideContractsReady = _icons | _codicon
