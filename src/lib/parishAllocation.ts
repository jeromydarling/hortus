/**
 * Parish garden allocation logic — pure functions, no I/O.
 *
 * The allocation policy is the evangelism mechanism in data form:
 * a share of plots reserved for neighbors, a share for parishioners,
 * and tithe rows whose harvest goes to the food pantry.
 */

export interface AllocationPolicy {
  /** Percent of plots for parishioners (0-100). */
  parishionerPct: number;
  /** Percent of plots reserved for neighbors (0-100). */
  neighborPct: number;
  /** Percent of plots as tithe rows for the pantry (0-100). */
  tithePct: number;
}

export interface AllocationCounts {
  parishioner: number;
  neighbor: number;
  tithe: number;
  total: number;
}

export const DEFAULT_POLICY: AllocationPolicy = {
  parishionerPct: 40,
  neighborPct: 40,
  tithePct: 20,
};

/** Normalize a policy so percentages sum to 100. */
export function normalizePolicy(policy: AllocationPolicy): AllocationPolicy {
  const parishioner = Math.max(0, policy.parishionerPct);
  const neighbor = Math.max(0, policy.neighborPct);
  const tithe = Math.max(0, policy.tithePct);
  const sum = parishioner + neighbor + tithe;
  if (sum === 0) return { ...DEFAULT_POLICY };
  return {
    parishionerPct: (parishioner / sum) * 100,
    neighborPct: (neighbor / sum) * 100,
    tithePct: (tithe / sum) * 100,
  };
}

/**
 * Convert a policy into whole plot counts for a garden of `totalPlots`.
 * Uses largest-remainder rounding so counts always sum to totalPlots.
 * Ties break neighbor > tithe > parishioner: when in doubt, the
 * neighbor plot and the pantry row win the extra bed.
 */
export function allocationCounts(
  totalPlots: number,
  policy: AllocationPolicy = DEFAULT_POLICY,
): AllocationCounts {
  const total = Math.max(0, Math.floor(totalPlots));
  if (total === 0) return { parishioner: 0, neighbor: 0, tithe: 0, total: 0 };
  const p = normalizePolicy(policy);
  const raw = [
    { key: "parishioner" as const, exact: (total * p.parishionerPct) / 100, tie: 0 },
    { key: "neighbor" as const, exact: (total * p.neighborPct) / 100, tie: 2 },
    { key: "tithe" as const, exact: (total * p.tithePct) / 100, tie: 1 },
  ];
  const counts = { parishioner: 0, neighbor: 0, tithe: 0, total };
  let assigned = 0;
  for (const r of raw) {
    counts[r.key] = Math.floor(r.exact);
    assigned += counts[r.key];
  }
  const byRemainder = [...raw].sort((a, b) => {
    const diff = b.exact - Math.floor(b.exact) - (a.exact - Math.floor(a.exact));
    return diff !== 0 ? diff : b.tie - a.tie;
  });
  for (const r of byRemainder) {
    if (assigned >= total) break;
    counts[r.key] += 1;
    assigned += 1;
  }
  return counts;
}

export type GardenerKind = "parishioner" | "neighbor";

export interface WaitlistEntry {
  id: string;
  name: string;
  kind: GardenerKind;
  /** ISO date the person joined the waitlist. */
  joinedAt: string;
}

/**
 * Order a waitlist for offering the next open plot of a given kind.
 * Neighbor plots go to neighbors first (oldest first); parishioner
 * plots go to parishioners first. The other kind fills only if the
 * preferred kind has nobody waiting.
 */
export function orderWaitlist(
  entries: WaitlistEntry[],
  plotKind: GardenerKind,
): WaitlistEntry[] {
  return [...entries].sort((a, b) => {
    const aPref = a.kind === plotKind ? 0 : 1;
    const bPref = b.kind === plotKind ? 0 : 1;
    if (aPref !== bPref) return aPref - bPref;
    return a.joinedAt.localeCompare(b.joinedAt);
  });
}

export interface ParishReportInput {
  poundsDonated: number;
  householdsServed: number;
  volunteerHours: number;
  neighborPlots: number;
  parishionerPlots: number;
  tithePlots: number;
  encounters: number;
  laudatoActionsCompleted: number;
  laudatoActionsTotal: number;
}

export interface ParishReport extends ParishReportInput {
  totalPlots: number;
  neighborSharePct: number;
  laudatoProgressPct: number;
}

/** Roll raw parish numbers into the summary a pastor / funder reads. */
export function buildParishReport(input: ParishReportInput): ParishReport {
  const totalPlots = input.neighborPlots + input.parishionerPlots + input.tithePlots;
  return {
    ...input,
    totalPlots,
    neighborSharePct:
      totalPlots === 0 ? 0 : Math.round((input.neighborPlots / totalPlots) * 100),
    laudatoProgressPct:
      input.laudatoActionsTotal === 0
        ? 0
        : Math.round(
            (input.laudatoActionsCompleted / input.laudatoActionsTotal) * 100,
          ),
  };
}
