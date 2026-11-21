import "server-only";
import { getTicket } from "@/storage";
import { notFound } from "next/navigation";
import { publicTicket } from "@/lib/public-ticket";

export const loadTicket = async (ticketId: string) => {
  const ticket = await getTicket(ticketId);

  if (!ticket) notFound();

  return publicTicket(ticket);
};
