export const HALLS = {
  A: {
    rows: 8,
    columns: 12,
    aislesAfter: [6],
    removed: [],
    vipRows: ["G", "H"],
    staggered: false,
  },
  B: {
    rows: 10,
    columns: 14,
    aislesAfter: [4, 10],
    removed: ["A1", "A2", "A13", "A14", "B1", "B14"],
    vipRows: ["E", "F"],
    staggered: false,
  },
  C: {
    rows: 6,
    columns: 10,
    aislesAfter: [],
    removed: [],
    vipRows: ["A", "F"],
    staggered: true,
  },
  D: {
    rows: 8,
    columns: 10,
    aislesAfter: [5],
    removed: [],
    vipRows: ["G", "H"],
    staggered: false,
  },
  E: {
    rows: 7,
    columns: 12,
    aislesAfter: [6],
    removed: [],
    vipRows: ["F", "G"],
    staggered: false,
  },
} satisfies Record<string, Hall>;

export const hallIds = Object.keys(HALLS) as HallId[];
