import "server-only";
import { notFound } from "next/navigation";
import { getTicket, publicTicket } from "@/lib/server";
export const loadTicket = async (ticketId: string) => {
  const ticket = await getTicket(ticketId);
  if (!ticket) notFound();
  return publicTicket(ticket);
};
