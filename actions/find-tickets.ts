"use server";

import { phoneSchema } from "@/schemas/booking";
import { actionError } from "@/lib/action-error";
import { publicTicket } from "@/lib/public-ticket";
import { getTicketsByPhone } from "@/storage/bookings";

export const findTickets = async (phone: string) => {
  try {
    const tickets = await getTicketsByPhone(phoneSchema.parse(phone));

    return { tickets: tickets.map(publicTicket) };
  } catch (error) {
    return actionError(error);
  }
};
