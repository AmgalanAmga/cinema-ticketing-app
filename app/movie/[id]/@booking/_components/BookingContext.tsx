"use client";

import { createContext, useContext, type ReactNode } from "react";
import { useBookingSelection, type BookingPanelType } from "../_hooks/useBookingSelection";

const BookingContext = createContext<ReturnType<typeof useBookingSelection> | null>(null);

type BookingProviderProps = BookingPanelType & { children: ReactNode };

export const BookingProvider = ({ children, ...movie }: BookingProviderProps) => {
  const booking = useBookingSelection(movie);
  return <BookingContext.Provider value={booking}>{children}</BookingContext.Provider>;
};

export const useBooking = () => {
  const booking = useContext(BookingContext);
  if (!booking) throw new Error("useBooking requires a BookingProvider.");
  return booking;
};
