import { useEffect, useState } from "react";
import { toast } from "sonner";
import { getHallSeats } from "@/lib/hall-seats";

const MAX_SEATS_PER_BOOKING = 8;

export const useSeatSelection = (hall: HallId, bookedSeats: string[]) => {
  const [requestedSeatIds, setRequestedSeatIds] = useState<string[]>([]);

  // A seat can become unavailable while this page is open.
  const availableSeatIds = requestedSeatIds.filter(
    (seatId) => !bookedSeats.includes(seatId),
  );
  const hasUnavailableSelection =
    availableSeatIds.length < requestedSeatIds.length;

  useEffect(() => {
    if (hasUnavailableSelection) {
      toast.info(
        "A selected seat was just booked. Your selection has been updated.",
      );
    }
  }, [hasUnavailableSelection]);

  const allSeats = getHallSeats(hall);
  const selectedSeats = allSeats.filter((seat) =>
    availableSeatIds.includes(seat.id),
  );
  const total = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);

  const clearSeats = () => setRequestedSeatIds([]);

  const toggleSeat = (seatId: string) => {
    const isSelected = availableSeatIds.includes(seatId);

    if (isSelected) {
      const remainingSeatIds = availableSeatIds.filter(
        (selectedSeatId) => selectedSeatId !== seatId,
      );
      setRequestedSeatIds(remainingSeatIds);
      return;
    }

    if (availableSeatIds.length >= MAX_SEATS_PER_BOOKING) {
      toast.info("You can choose up to 8 seats per booking.");
      return;
    }

    setRequestedSeatIds([...availableSeatIds, seatId]);
  };

  return {
    selectedSeatIds: availableSeatIds,
    selectedSeats,
    total,
    toggleSeat,
    clearSeats,
  };
};
