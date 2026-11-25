"use server";

import { getTicketsByPhone } from "@/storage/bookings";
import { phoneSchema } from "@/schemas/booking";
import { publicTicket } from "@/lib/public-ticket";
import { actionError } from "@/lib/action-error";

export const findTickets = async (phone: string) => {
  try {
    const tickets = await getTicketsByPhone(phoneSchema.parse(phone));
    return { tickets: tickets.map(publicTicket) };
  } catch (error) {
    return actionError(error);
  }
};
