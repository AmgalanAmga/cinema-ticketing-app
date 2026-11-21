import { PRICES } from "./pricing";
export const HALLS = {
  A: {
    rows: 8,
    columns: 12,
    aislesAfter: [6],
    removed: [],
    vipRows: ["G", "H"],
    staggered: false,
    description: "The grand auditorium",
  },
  B: {
    rows: 10,
    columns: 14,
    aislesAfter: [4, 10],
    removed: ["A1", "A2", "A13", "A14", "B1", "B14"],
    vipRows: ["E", "F"],
    staggered: false,
    description: "A bigger picture",
  },
  C: {
    rows: 6,
    columns: 10,
    aislesAfter: [],
    removed: [],
    vipRows: ["A", "F"],
    staggered: true,
    description: "An intimate escape",
  },
} satisfies Record<string, Hall>;
export const hallIds = Object.keys(HALLS) as HallId[];
export const getHallSeats = (hall: HallId): SeatInfo[] => {
  const config: Hall = HALLS[hall];
  const seats: SeatInfo[] = [];
  for (let row = 0; row < config.rows; row++) {
    const letter = String.fromCharCode(65 + row);
    const type = config.vipRows.includes(letter) ? "vip" : "standard";
    for (let column = 1; column <= config.columns; column++) {
      const id = letter + column;
      if (!config.removed.includes(id)) {
        seats.push({ id, type, price: PRICES[type] });
      }
    }
  }
  return seats;
};
