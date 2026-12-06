import { useState } from "react";
import { toast } from "sonner";
import { getHallSeats } from "@/lib/hall-seats";

const MAX_SEATS_PER_BOOKING = 8;

export const useSeatSelection = (hall: HallId, bookedSeats: string[]) => {
  const [chosenSeatIds, setChosenSeatIds] = useState<string[]>([]);

  const selectedSeats = getHallSeats(hall).filter((seat) => chosenSeatIds.includes(seat.id) && !bookedSeats.includes(seat.id));
  const selectedSeatIds = selectedSeats.map((seat) => seat.id);
  const total = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);

  const clearSeats = () => setChosenSeatIds([]);

  const toggleSeat = (seatId: string) => {
    if (selectedSeatIds.includes(seatId)) {
      setChosenSeatIds(selectedSeatIds.filter((id) => id !== seatId));
      return;
    }

    if (selectedSeatIds.length >= MAX_SEATS_PER_BOOKING) {
      toast.info("You can choose up to 8 seats per booking.");
      return;
    }

    setChosenSeatIds([...selectedSeatIds, seatId]);
  };

  return { selectedSeatIds, selectedSeats, total, toggleSeat, clearSeats };
};
