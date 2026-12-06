"use client";

import { createContext, useContext } from "react";

type SeatAvailability = {
  bookedSeatIds: string[];
  isLoading: boolean;
  hasError: boolean;
  errorMessage: string | undefined;
  refresh: () => void;
};

export type BookingContextValue = {
  movieId: number;
  title: string;
  hall: HallId;
  days: string[];
  dailyTime: string;
  date: string;
  selectDate: (date: string) => void;
  time: string;
  selectTime: (time: string) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (isOpen: boolean) => void;
  availability: SeatAvailability;
  screeningHasStarted: boolean;
  canContinue: boolean;
  selectedSeatIds: string[];
  selectedSeats: SeatInfo[];
  total: number;
  toggleSeat: (seatId: string) => void;
  clearSeats: () => void;
};

export const BookingContext = createContext<BookingContextValue | null>(null);

export const useBooking = (): BookingContextValue => {
  const booking = useContext(BookingContext);

  if (booking === null) {
    throw new Error("useBooking must be used inside BookingPanel.");
  }

  return booking;
};
