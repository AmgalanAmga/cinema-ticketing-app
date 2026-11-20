import "server-only";
import { notFound } from "next/navigation";
import { getTicket } from "./storage";
import { publicTicket } from "./public-ticket";
export const loadTicket = async (ticketId: string) => {
  const ticket = await getTicket(ticketId);
  if (!ticket) notFound();
  return publicTicket(ticket);
};
