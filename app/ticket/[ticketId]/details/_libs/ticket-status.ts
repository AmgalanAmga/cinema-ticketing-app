import { slotEnd } from "@/lib";

const hasSlotEnded = (date: string, time: string) => slotEnd(date, time) <= Date.now();

export const getTicketStatus = (ticket: Ticket) => {
  if (ticket.status === "used") return "Already used";

  if (hasSlotEnded(ticket.date, ticket.time)) return "Expired";

  return "Valid";
};
