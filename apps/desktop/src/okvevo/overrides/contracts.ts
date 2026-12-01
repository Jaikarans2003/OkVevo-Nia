/**
 * Override ↔ upstream type contracts.
 *
 * Add one `ExpectTrue<AssertOverrideContract<…>>` line per file under this
 * folder (mirror path).
 */
import type * as UpstreamIcons from '@upstream/lib/icons'

import type { AssertOverrideContract, ExpectTrue } from '../override-contract'

import type * as OverrideIcons from './lib/icons'

type _icons = ExpectTrue<AssertOverrideContract<typeof UpstreamIcons, typeof OverrideIcons>>

/** Keeps this module in the `tsc` graph. */
export type OverrideContractsReady = _icons
