import { useEffect, useState } from "react";
import { isSlotInPast } from "@/lib";
import { useSeatSelection } from "./useSeatSelection";
import { useSeats } from "./use-seats";

export const useBookingSelection = ({
  movieId,
  title,
  hall,
  days,
  dailyTime,
  initialNow,
}: BookingPanelProps) => {
  const [date, setDate] = useState(days[0]);
  const [time, setTime] = useState("");
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(initialNow);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setCurrentTime(Date.now());
    }, 10_000);

    return () => window.clearInterval(intervalId);
  }, []);

  const seatQuery = useSeats(movieId, date, time);
  const bookedSeatIds = seatQuery.data?.bookedSeats ?? [];

  const availability = {
    bookedSeatIds,
    isLoading: seatQuery.isPending,
    hasError: seatQuery.isError,
    errorMessage: seatQuery.error?.message,
    refresh: () => {
      void seatQuery.refetch();
    },
  };

  const seatSelection = useSeatSelection(hall, bookedSeatIds);

  const selectDate = (nextDate: string) => {
    setDate(nextDate);
    setTime("");
    seatSelection.clearSeats();
  };

  const selectTime = (nextTime: string) => {
    if (nextTime === time) return;

    setTime(nextTime);
    seatSelection.clearSeats();
  };

  const screeningHasStarted = isSlotInPast(date, dailyTime, currentTime);
  const canContinue =
    Boolean(time) &&
    !screeningHasStarted &&
    !seatQuery.isPending &&
    !seatQuery.isError;

  return {
    movieId,
    title,
    hall,
    days,
    dailyTime,
    date,
    selectDate,
    time,
    selectTime,
    isCheckoutOpen,
    setIsCheckoutOpen,
    availability,
    screeningHasStarted,
    canContinue,
    ...seatSelection,
  };
};
