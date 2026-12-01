/**
 * Override ↔ upstream type contracts.
 *
 * Add one `ExpectTrue<AssertOverrideContract<…>>` line per file under this
 * folder (mirror path). Empty until Phase 4+ lands real overrides; the helpers
 * and `@upstream/*` path are verified by `../override-contract.test.ts`.
 */
// Smoke: `@upstream/*` → `src/*` (tsconfig paths). Real pairs replace this later.
import type * as UpstreamIcons from '@upstream/lib/icons'

import type { AssertOverrideContract, ExpectTrue } from '../override-contract'

// Registry stays intentionally empty of product overrides for now.
// Example (uncomment when the mirror exists):
// import type * as UpstreamButton from '@upstream/components/ui/button'
// import type * as OverrideButton from './components/ui/button'
// type _button = ExpectTrue<AssertOverrideContract<typeof UpstreamButton, typeof OverrideButton>>

/** Keeps this module in the `tsc` graph even with zero product overrides. */
export type OverrideContractsReady = ExpectTrue<
  AssertOverrideContract<{ ok: true }, { ok: true; extra?: string }>
>

type _upstreamPathResolves = keyof typeof UpstreamIcons
