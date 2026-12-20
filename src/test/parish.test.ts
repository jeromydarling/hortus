import { describe, it, expect } from "vitest";
import {
  allocationCounts,
  buildParishReport,
  normalizePolicy,
  orderWaitlist,
  DEFAULT_POLICY,
} from "@/lib/parishAllocation";
import { DEMO_PARISH } from "@/demo/parishFixture";

describe("parish allocation", () => {
  it("default policy splits 24 plots 40/40/20", () => {
    const c = allocationCounts(24, DEFAULT_POLICY);
    expect(c.total).toBe(24);
    expect(c.parishioner + c.neighbor + c.tithe).toBe(24);
    // 9.6 / 9.6 / 4.8 -> largest remainder, neighbor wins the tie
    expect(c.neighbor).toBe(10);
    expect(c.tithe).toBe(5);
    expect(c.parishioner).toBe(9);
  });

  it("counts always sum to total for any garden size", () => {
    for (let n = 0; n <= 60; n++) {
      const c = allocationCounts(n);
      expect(c.parishioner + c.neighbor + c.tithe).toBe(n);
    }
  });

  it("zero plots yields zeros", () => {
    expect(allocationCounts(0)).toEqual({
      parishioner: 0,
      neighbor: 0,
      tithe: 0,
      total: 0,
    });
  });

  it("normalizes policies that do not sum to 100", () => {
    const p = normalizePolicy({ parishionerPct: 1, neighborPct: 1, tithePct: 2 });
    expect(p.parishionerPct).toBeCloseTo(25);
    expect(p.neighborPct).toBeCloseTo(25);
    expect(p.tithePct).toBeCloseTo(50);
  });

  it("all-zero policy falls back to default", () => {
    expect(normalizePolicy({ parishionerPct: 0, neighborPct: 0, tithePct: 0 })).toEqual(
      DEFAULT_POLICY,
    );
  });

  it("neighbor-majority policy gives neighbors the most plots", () => {
    const c = allocationCounts(20, { parishionerPct: 25, neighborPct: 60, tithePct: 15 });
    expect(c.neighbor).toBe(12);
    expect(c.neighbor).toBeGreaterThan(c.parishioner);
  });
});

describe("parish waitlist", () => {
  const entries = DEMO_PARISH.waitlist;

  it("neighbor plot is offered to the longest-waiting neighbor first", () => {
    const ordered = orderWaitlist(entries, "neighbor");
    expect(ordered[0]?.name).toBe("Elena R.");
    expect(ordered[0]?.kind).toBe("neighbor");
  });

  it("parishioner plot is offered to the longest-waiting parishioner first", () => {
    const ordered = orderWaitlist(entries, "parishioner");
    expect(ordered[0]?.name).toBe("The Okafor family");
  });

  it("does not mutate the input", () => {
    const copy = [...entries];
    orderWaitlist(entries, "neighbor");
    expect(entries).toEqual(copy);
  });
});

describe("parish report", () => {
  it("rolls demo numbers into pastor/funder summary", () => {
    const r = buildParishReport(DEMO_PARISH.report);
    expect(r.totalPlots).toBe(24);
    expect(r.neighborSharePct).toBe(42);
    expect(r.laudatoProgressPct).toBe(64);
    expect(r.poundsDonated).toBe(1240);
  });

  it("handles an empty garden without dividing by zero", () => {
    const r = buildParishReport({
      poundsDonated: 0,
      householdsServed: 0,
      volunteerHours: 0,
      neighborPlots: 0,
      parishionerPlots: 0,
      tithePlots: 0,
      encounters: 0,
      laudatoActionsCompleted: 0,
      laudatoActionsTotal: 0,
    });
    expect(r.totalPlots).toBe(0);
    expect(r.neighborSharePct).toBe(0);
    expect(r.laudatoProgressPct).toBe(0);
  });
});
