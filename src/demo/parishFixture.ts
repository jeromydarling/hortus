/**
 * Demo parish fixture — St. Fiacre Parish, Long Beach (fictional demo parish).
 * Lets parish pages render standalone in demo mode, like DEMO_COMMUNITY.
 * All people are invented demo records.
 */
export const DEMO_PARISH = {
  id: "demo-parish",
  name: "St. Fiacre Parish",
  city: "Long Beach, CA",
  diocese: "Archdiocese of Los Angeles",
  pastoralRegion: "San Pedro",
  pastor: "Fr. Demo Pastor",
  steward: "Maria Alvarez",
  stewardRole: "Garden steward (lay lead)",
  pantryPartner: "St. Vincent de Paul food pantry",
  laudatoStatus: "in_progress" as const,
  hardinessZone: "10b",
  landNote: "South lot, formerly lawn — 24 raised beds, drip irrigation",
  policy: { parishionerPct: 40, neighborPct: 40, tithePct: 20 },
  totalPlots: 24,
  plots: [
    { id: "p1", label: "A1", kind: "neighbor" as const, gardener: "Rosa M.", crop: "Tomatoes, basil", status: "thriving" },
    { id: "p2", label: "A2", kind: "neighbor" as const, gardener: "James T.", crop: "Peppers, squash", status: "thriving" },
    { id: "p3", label: "A3", kind: "parishioner" as const, gardener: "The Nguyen family", crop: "Herbs, greens", status: "thriving" },
    { id: "p4", label: "A4", kind: "parishioner" as const, gardener: "Deacon Paul", crop: "Beans, corn", status: "needs_water" },
    { id: "p5", label: "B1", kind: "tithe" as const, gardener: "Pantry row", crop: "Chard, kale, carrots", status: "thriving" },
    { id: "p6", label: "B2", kind: "tithe" as const, gardener: "Pantry row", crop: "Cabbage, beets", status: "thriving" },
    { id: "p7", label: "B3", kind: "neighbor" as const, gardener: "Aisha K.", crop: "Eggplant, okra", status: "new" },
    { id: "p8", label: "B4", kind: "neighbor" as const, gardener: null, crop: null, status: "open" },
  ],
  waitlist: [
    { id: "w1", name: "Elena R.", kind: "neighbor" as const, joinedAt: "2026-11-02" },
    { id: "w2", name: "The Okafor family", kind: "parishioner" as const, joinedAt: "2026-10-18" },
    { id: "w3", name: "Sam D.", kind: "neighbor" as const, joinedAt: "2026-12-01" },
    { id: "w4", name: "Grace L.", kind: "parishioner" as const, joinedAt: "2026-12-10" },
  ],
  neighbors: [
    { id: "n1", name: "Rosa M.", plot: "A1", language: "Spanish", firstContact: "2026-09-14", note: "Lives across 20th St. Came for the blessing, stayed for tomatoes." },
    { id: "n2", name: "James T.", plot: "A2", language: "English", firstContact: "2026-09-20", note: "Retired, gardens most mornings. Mentors new plot holders." },
    { id: "n3", name: "Aisha K.", plot: "B3", language: "English", firstContact: "2026-11-30", note: "New to the block. Asked about kids' garden mornings." },
  ],
  encounters: [
    { id: "e1", date: "2026-09-14", kind: "garden_blessing", who: "Rosa M. + 30 neighbors", note: "Blessing of the garden after 11am Mass. Coffee and pan dulce." },
    { id: "e2", date: "2026-10-04", kind: "workday", who: "12 parishioners, 5 neighbors", note: "St. Francis feast workday. Mulch laid on all paths." },
    { id: "e3", date: "2026-11-22", kind: "harvest_meal", who: "40 at table", note: "Harvest thanksgiving meal in the hall. Pantry families invited first." },
    { id: "e4", date: "2026-12-13", kind: "invitation", who: "James T.", note: "Invited to Christmas Eve Mass by Deacon Paul. No pressure, door open." },
  ],
  calendar: [
    { id: "c1", dateLabel: "Jan", title: "Blessing of seeds", kind: "liturgical", note: "Seed blessing at Sunday Masses; winter greens and peas go in (Zone 10)." },
    { id: "c2", dateLabel: "Feb–Mar", title: "Lent planting", kind: "planting", note: "Tomatoes and peppers started; almsgiving row dedicated for Lent." },
    { id: "c3", dateLabel: "Apr", title: "Rogation days", kind: "liturgical", note: "Procession around the beds; pray for rain and the neighborhood." },
    { id: "c4", dateLabel: "May–Jun", title: "Summer abundance", kind: "planting", note: "Squash, beans, corn. Drip zones checked weekly; mulch topped up." },
    { id: "c5", dateLabel: "Sep 1", title: "St. Fiacre / Season of Creation", kind: "liturgical", note: "Patron of gardeners. Garden open house for the block." },
    { id: "c6", dateLabel: "Oct 4", title: "St. Francis workday", kind: "liturgical", note: "Laudato Si' workday; compost turned, paths re-mulched." },
    { id: "c7", dateLabel: "Nov", title: "Harvest thanksgiving", kind: "liturgical", note: "Meal in the hall; first fruits to the pantry, report to the parish." },
    { id: "c8", dateLabel: "Dec", title: "Advent greens", kind: "planting", note: "Winter greens, garlic, cover crop on resting beds. Water budget review." },
  ],
  waterZones: [
    { id: "z1", name: "North beds (A row)", method: "Drip", schedule: "Tue/Thu/Sat 5am, 25 min", mulch: "Wood chip, good", monthlyGallons: 900 },
    { id: "z2", name: "South beds (B row)", method: "Drip", schedule: "Tue/Thu/Sat 5:30am, 25 min", mulch: "Straw, needs top-up", monthlyGallons: 850 },
    { id: "z3", name: "Fruit trees", method: "Soaker", schedule: "Sun 6am, 45 min", mulch: "Wood chip, good", monthlyGallons: 300 },
  ],
  report: {
    poundsDonated: 1240,
    householdsServed: 86,
    volunteerHours: 412,
    neighborPlots: 10,
    parishionerPlots: 9,
    tithePlots: 5,
    encounters: 27,
    laudatoActionsCompleted: 9,
    laudatoActionsTotal: 14,
  },
  nriSignals: [
    { id: "s1", type: "checkin", text: "Steward Maria has logged 9 straight weeks without a day off. Consider a co-steward." },
    { id: "s2", type: "plot_neglect", text: "Plot A4 looks dry two checks in a row. A kind word and a watering buddy, not a warning." },
    { id: "s3", type: "invitation_ready", text: "James T. has come to every workday since September. He may welcome an invitation." },
  ],
};
