import "server-only";
import { notFound } from "next/navigation";
import { getTicket } from "@/lib/storage";
import { publicTicket } from "@/lib/public-ticket";
export const loadTicket = async (ticketId: string) => {
  const ticket = await getTicket(ticketId);
  if (!ticket) notFound();
  return publicTicket(ticket);
};
