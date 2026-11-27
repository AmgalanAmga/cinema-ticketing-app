"use client";

import { createContext, useContext } from "react";
import type { useBookingSelection } from "../../_hooks/useBookingSelection";

export const BookingContext = createContext<ReturnType<
  typeof useBookingSelection
> | null>(null);

export const useBooking = () => {
  const booking = useContext(BookingContext);
  if (!booking) throw new Error("useBooking requires a BookingPanel.");
  return booking;
};
