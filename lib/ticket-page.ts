import "server-only";
import { notFound } from "next/navigation";
import { getTicket } from "./storage";
import { ticketIdSchema, maskPhone } from "./validation";
export const loadTicket = async (ticketId: string) => {
  if (!ticketIdSchema.safeParse(ticketId).success) notFound();
  const ticket = await getTicket(ticketId);
  if (!ticket) notFound();
  return { ...ticket, phone: maskPhone(ticket.phone), email: undefined };
};
