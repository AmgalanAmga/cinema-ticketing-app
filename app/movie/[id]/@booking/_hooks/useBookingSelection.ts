import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useSeats } from "./use-seats";
import { getHallSeats } from "@/lib/halls.config";
import { isSlotInPast } from "@/lib/schedule";
import type { BookingSlot } from "../_lib/weekly-showtimes";
export type BookingPanelType = {
  movieId: number;
  title: string;
  hall: HallId;
  days: string[];
  schedule: Record<string, BookingSlot[]>;
  timezone: string;
};

export const useBookingSelection = ({ movieId, hall, days, schedule, timezone }: Omit<BookingPanelType, "title">) => {
  const [date, setDate] = useState(days[0]);
  const [time, setTime] = useState("");
  const [checkout, setCheckout] = useState(false);
  const [now, setNow] = useState<number | null>(null);
  const [requestedSeats, setSelected] = useState<string[]>([]);
  const availability = useSeats(movieId, date, time);
  const isAvailable = (id: string) => !availability.data?.bookedSeats.includes(id);
  const selected = requestedSeats.filter(isAvailable);
  const selectionChanged = selected.length < requestedSeats.length;
  const seats = getHallSeats(hall).filter((s) => selected.includes(s.id));
  const total = seats.reduce((sum, s) => sum + s.price, 0);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 10000);
    return () => clearInterval(timer);
  }, []);
  const clear = () => setSelected([]);
  const chooseTime = (nextTime: string) => {
    if (nextTime === time) return;
    clear();
    setTime(nextTime);
  };
  const chooseDate = (nextDate: string) => {
    setDate(nextDate);
    chooseTime("");
  };

  const notifySeatConflict = () => {
    if (selectionChanged) toast.info("A selected seat was just booked. Your selection has been updated.");
  };
  useEffect(notifySeatConflict, [selectionChanged]);
  const slots = schedule[date].map((s) => ({
    ...s,
    started: now === null ? s.started : isSlotInPast(date, s.time, now, timezone),
  }));
  const started = slots.find((s) => s.time === time)?.started;
  const ready = !!time && !started && !availability.isPending && !availability.isError;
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
  return {
    date,
    chooseDate,
    time,
    chooseTime,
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
