"use server";

import { createBooking } from "@/storage/bookings";
import type { BookingInput } from "@/schemas/booking-request";

export const bookTicket = async (data: BookingInput) => {
  try {
    const ticket = await createBooking(data);

    if (!ticket)
      return {
        error:
          "Some of your seats were just booked. Please choose another seat.",
        conflict: true,
      };
    return { ticketId: ticket.ticketId };
  } catch (cause) {
    throw new Error("Could not book your ticket.", { cause });
  }
};
