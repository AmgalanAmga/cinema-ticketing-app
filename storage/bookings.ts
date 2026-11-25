import { randomUUID } from "node:crypto";
import { deleteJSON, readJSON, saveJSON, seatPath, type SeatFile } from "@/storage";

const createSeatConflictError = () => {
  const error = new Error("Some of your seats were just booked. Please choose another seat.");

  error.name = "SeatConflictError";

  return error;
};

export const createBooking = async (data: Omit<Ticket, "ticketId" | "status" | "createdAt">) => {
  const name = seatPath(data.movieId, data.date, data.time);
  const ticket: Ticket = {
    ...data,
    ticketId: randomUUID(),
    status: "valid",
    createdAt: new Date().toISOString(),
  };
  const ticketPath = `tickets/${ticket.ticketId}.json`;
  // Follow the data flow: check seats -> save ticket -> reserve seats.
  const initial = await readJSON<SeatFile>(name);
  const bookedSeats = initial?.data.bookedSeats ?? [];
  if (data.seats.some((s) => bookedSeats.includes(s.id))) throw createSeatConflictError();
  await saveJSON(ticketPath, ticket);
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
    // del = delete a ticket whose seat reservation failed. Never delete a newer shared seat file.
    const committed = await readJSON<SeatFile>(name).catch(() => undefined);
    if (committed?.data.ticketIds?.includes(ticket.ticketId)) {
      return ticket;
    }
    // If the network outcome is unknown, preserve the prepared ticket for reconciliation.
    if (committed !== undefined) {
      await deleteJSON(ticketPath).catch(() => undefined);
      if (data.seats.some((seat) => committed?.data.bookedSeats.includes(seat.id))) throw createSeatConflictError();
    }
    throw error;
  }
  return ticket;
};
