import { toast } from "sonner";
import { useEffect, useState } from "react";
import { getHallSeats } from "@/lib/hall-seats";

export const useSeatSelection = (hall: HallId, bookedSeats: string[]) => {
  const [requestedSeats, setSelected] = useState<string[]>([]);
  const isAvailable = (id: string) => !bookedSeats.includes(id);
  const selected = requestedSeats.filter(isAvailable);
  const selectionChanged = selected.length < requestedSeats.length;
  const seats = getHallSeats(hall).filter((s) => selected.includes(s.id));
  const total = seats.reduce((sum, s) => sum + s.price, 0);
  const clear = () => setSelected([]);
  const notifySeatConflict = () => {
    if (selectionChanged)
      toast.info(
        "A selected seat was just booked. Your selection has been updated.",
      );
  };
  useEffect(notifySeatConflict, [selectionChanged]);
  const selectSeat = (id: string) => {
    if (selected.length === 8 && !selected.includes(id)) {
      toast.info("You can choose up to 8 seats per booking.");
      return;
    }
    if (selected.includes(id)) {
      const keepOtherSeats = (seatId: string) => seatId !== id;
      setSelected(selected.filter(keepOtherSeats));
    } else {
      setSelected([...selected, id]);
    }
  };
  return { selected, seats, total, selectSeat, clear };
};
