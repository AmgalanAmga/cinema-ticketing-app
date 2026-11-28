import { useSeatSelection } from "./useSeatSelection";
import { useSeats } from "./use-seats";
import { useEffect, useState } from "react";
import { isSlotInPast } from "@/lib";

export const useBookingSelection = ({ movieId, title, hall, days, dailyTime, initialNow }: BookingPanelProps) => {
  const [date, setDate] = useState(days[0]);
  const [time, setTime] = useState("");
  const [checkout, setCheckout] = useState(false);
  const [now, setNow] = useState(initialNow);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 10000);
    return () => clearInterval(timer);
  }, []);
  const availability = useSeats(movieId, date, time);
  const selection = useSeatSelection(hall, availability.data?.bookedSeats ?? []);
  const chooseTime = (nextTime: string) => {
    if (nextTime === time) return;
    selection.clear();
    setTime(nextTime);
  };
  const chooseDate = (nextDate: string) => {
    setDate(nextDate);
    chooseTime("");
  };

  const started = isSlotInPast(date, dailyTime, now);
  const ready = !!time && !started && !availability.isPending && !availability.isError;
  return {
    movieId,
    title,
    hall,
    days,
    dailyTime,
    date,
    chooseDate,
    time,
    chooseTime,
    checkout,
    setCheckout,
    availability,
    started,
    ready,
    ...selection,
  };
};
