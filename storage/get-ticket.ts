import { readJSON } from "./files";
import { seatPath, type SeatFile } from "./seats";

export const ticketPath = (id: string) => `tickets/${id}.json`;

export const readReservedTicket = async (ticketId: string) => {
  if (!/^[A-Za-z0-9_-]{1,128}$/.test(ticketId)) return null;

  const file = await readJSON<Ticket>(ticketPath(ticketId));
  if (!file) return null;

  // Booking creates the ticket before reserving its seats.
  const ticket = file.data;
  const path = seatPath(ticket.movieId, ticket.date, ticket.time);
  const seats = await readJSON<SeatFile>(path);
  if (!seats?.data.ticketIds?.includes(ticketId)) return null;

  return file;
};

export const getTicket = async (id: string) => (await readReservedTicket(id))?.data ?? null;
