import { PRICES } from "./pricing";
import type { HallId, SeatInfo } from "./types";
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
} satisfies Record<
  string,
  {
    rows: number;
    columns: number;
    aislesAfter: number[];
    removed: string[];
    vipRows: string[];
    staggered: boolean;
    description: string;
  }
>;
export const hallIds = Object.keys(HALLS) as HallId[];
export const getHallSeats = (hall: HallId): SeatInfo[] => {
  const config = HALLS[hall];
  return Array.from({ length: config.rows }, (_, row) =>
    Array.from({ length: config.columns }, (_, column) => {
      const letter = String.fromCharCode(65 + row);
      const type = config.vipRows.includes(letter) ? "vip" : "standard";
      return {
        id: `${letter}${column + 1}`,
        type,
        price: PRICES[type],
      } as SeatInfo;
    }),
  )
    .flat()
    .filter((seat) => !(config.removed as readonly string[]).includes(seat.id));
};
