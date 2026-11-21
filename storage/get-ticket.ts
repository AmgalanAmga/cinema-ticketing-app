import { readJSON } from "./files";
import { seatPath, type SeatFile } from "./seats";

export const getTicket = async (ticketId: string): Promise<Ticket | null> => {
  // Ticket IDs become filenames in storage.
  if (!/^[A-Za-z0-9_-]{1,128}$/.test(ticketId)) return null;
  const ticket = (await readJSON<Ticket | null>(`tickets/${ticketId}.json`, null)).data;
  if (!ticket) return null;
  // A prepared ticket is not valid until its seats are committed in the showtime file.
  const seats = (await readJSON<SeatFile>(seatPath(ticket.movieId, ticket.date, ticket.time), { bookedSeats: [] })).data;
  if (!seats.ticketIds?.includes(ticketId)) return null;
  return ticket;
};
