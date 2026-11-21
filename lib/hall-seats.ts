import { HALLS } from "@/constants";

const PRICES = { standard: 8, vip: 14 } as const;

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
