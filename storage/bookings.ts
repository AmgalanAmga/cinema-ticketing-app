import { randomUUID } from "node:crypto";
import { deleteJSON, readJSON, saveJSON, seatPath, ticketPath } from "@/storage";

export const createBooking = async (data: Omit<Ticket, "ticketId" | "status" | "createdAt">) => {
  const name = seatPath(data.movieId, data.date, data.time);
  const ticket: Ticket = {
    ...data,
    ticketId: randomUUID(),
    status: "valid",
    createdAt: new Date().toISOString(),
  };

  const ticketFile = ticketPath(ticket.ticketId);

  const initial = await readJSON<SeatFile>(name);
  const bookedSeats = initial?.data.bookedSeats ?? [];
  if (data.seats.some((s) => bookedSeats.includes(s.id))) return null;
  await saveJSON(ticketFile, ticket);
  
  try {
    await saveJSON(
      name,
      {
        bookedSeats: [...bookedSeats, ...data.seats.map((seat) => seat.id)],
        ticketIds: [...(initial?.data.ticketIds ?? []), ticket.ticketId],
      },
      initial?.etag,
    );
  } catch (error) {
    const committed = await readJSON<SeatFile>(name).catch(() => undefined);
    if (committed?.data.ticketIds?.includes(ticket.ticketId)) {
      return ticket;
    }
    if (committed !== undefined) {
      await deleteJSON(ticketFile).catch(() => undefined);
      if (data.seats.some((seat) => committed?.data.bookedSeats.includes(seat.id))) return null;
    }
    throw error;
  }
  return ticket;
};
