import { hasSlotEnded } from "@/lib/schedule";

export const getTicketStatus = (ticket: Ticket) => {
  if (ticket.status === "used") return "Already used";
  if (hasSlotEnded(ticket.date, ticket.time)) return "Expired";
  return "Valid";
};
