import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useSeatStore } from "@/stores/seat-store";
import { useSeats } from "@/hooks/use-seats";
import { getHallSeats } from "@/lib/halls.config";
import { isSlotInPast } from "@/lib/schedule";
import type { Slot } from "./ShowtimePicker";
export type BookingPanelType = {
  movieId: number;
  title: string;
  hall: HallId;
  days: string[];
  schedule: Record<string, Slot[]>;
  timezone: string;
};

export const useBookingSelection = ({
  movieId,
  hall,
  days,
  schedule,
  timezone,
}: Omit<BookingPanelType, "title">) => {
  const [date, setDate] = useState(days[0]);
  const [time, setTime] = useState("");
  const [checkout, setCheckout] = useState(false);
  const [now, setNow] = useState<number | null>(null);
  const { selected, setScreening, toggle, removeTaken, clear } = useSeatStore();
  const availability = useSeats(movieId, date, time);
  const seats = getHallSeats(hall).filter((s) => selected.includes(s.id));
  const total = seats.reduce((sum, s) => sum + s.price, 0);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 10000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    setScreening(`${movieId}/${date}/${time}`);
  }, [movieId, date, time, setScreening]);
  useEffect(() => {
    if (availability.data) {
      const taken = availability.data.bookedSeats;
      if (useSeatStore.getState().selected.some((s) => taken.includes(s)))
        toast.info(
          "A selected seat was just booked. Your selection has been updated.",
        );
      removeTaken(taken);
    }
  }, [availability.data, removeTaken]);
  const slots = schedule[date].map((s) => ({
    ...s,
    started:
      now === null ? s.started : isSlotInPast(date, s.time, now, timezone),
  }));
  const started = slots.find((s) => s.time === time)?.started;
  const ready =
    !!time && !started && !availability.isPending && !availability.isError;
  const selectSeat = (id: string) => {
    if (selected.length === 8 && !selected.includes(id)) {
      toast.info("You can choose up to 8 seats per booking.");
      return;
    }
    toggle(id);
  };
  return {
    date,
    setDate,
    time,
    setTime,
    checkout,
    setCheckout,
    availability,
    slots,
    started,
    ready,
    selected,
    selectSeat,
    seats,
    total,
    clear,
  };
};
