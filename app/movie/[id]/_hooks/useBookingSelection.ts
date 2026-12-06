import { useState } from "react";
import { getTodayDate, isSlotInPast } from "@/lib";
import { useSeatSelection } from "./useSeatSelection";
import { useSeats } from "./use-seats";

export type BookingSelection = BookingPanelProps & {
  date: string;
  selectDate: (date: string) => void;
  time: string;
  selectTime: (time: string) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (isOpen: boolean) => void;
  availability: {
    bookedSeatIds: string[];
    isLoading: boolean;
    refresh: () => void;
  };
  screeningHasStarted: boolean;
  canContinue: boolean;
  selectedSeatIds: string[];
  selectedSeats: SeatInfo[];
  total: number;
  toggleSeat: (seatId: string) => void;
  clearSeats: () => void;
};

export const useBookingSelection = (props: BookingPanelProps): BookingSelection => {
  const { movieId, hall, dailyTime } = props;
  const [date, setDate] = useState(getTodayDate);
  const [time, setTime] = useState("");
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const seatQuery = useSeats(movieId, date, time);
  const bookedSeatIds = seatQuery.data?.bookedSeats ?? [];

  const availability = {
    bookedSeatIds,
    isLoading: seatQuery.isPending,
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

  const screeningHasStarted = isSlotInPast(date, dailyTime);
  const canContinue = Boolean(time) && !screeningHasStarted && !seatQuery.isPending && !seatQuery.isError;

  return {
    ...props,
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
