import { randomUUID } from "node:crypto";
import { deleteJSON, getTicket, readJSON, saveJSON, seatPath, updateJSON, type SeatFile } from "@/storage";

const createSeatConflictError = () => {
  const error = new Error("Some of your seats were just booked. Please choose another seat.");

  error.name = "SeatConflictError";

  return error;
};

// Keep the existing Mongolian phone index so older tickets remain searchable.
const phoneIndexPath = (phone: string) => `phones/976${phone}.json`;

const updatePhone = async (ticket: Ticket) => {
  await updateJSON<{ ticketIds: string[] }>(phoneIndexPath(ticket.phone), { ticketIds: [] }, (old) => ({
    ticketIds: [...new Set([...old.ticketIds, ticket.ticketId])],
  }));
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
  // Follow the data flow: check seats -> save ticket -> reserve seats -> update phone index.
  const initial = await readJSON<SeatFile>(name, { bookedSeats: [] });
  if (data.seats.some((s) => initial.data.bookedSeats.includes(s.id))) throw createSeatConflictError();
  await saveJSON(ticketPath, ticket);
  try {
    await saveJSON(
      name,
      {
        bookedSeats: [...initial.data.bookedSeats, ...data.seats.map((seat) => seat.id)],
        ticketIds: [...(initial.data.ticketIds || []), ticket.ticketId],
      },
      initial,
    );
  } catch (error) {
    // del = delete a ticket whose seat reservation failed. Never delete a newer shared seat file.
    const committed = await readJSON<SeatFile>(name, {
      bookedSeats: [],
    }).catch(() => null);
    if (committed?.data.ticketIds?.includes(ticket.ticketId)) {
      await updatePhone(ticket).catch(() => undefined);
      return ticket;
    }
    // If the network outcome is unknown, preserve the prepared ticket for reconciliation.
    if (committed) {
      await deleteJSON(ticketPath).catch(() => undefined);
      if (data.seats.some((seat) => committed.data.bookedSeats.includes(seat.id))) throw createSeatConflictError();
    }
    throw error;
  }
  // A phone-index failure must NOT tell the customer their committed booking failed.
  // The ticket URL remains valid. Operational reconciliation can repair the index.
  await updatePhone(ticket).catch(() => console.error("CineSeat: phone index needs repair for a committed ticket."));
  return ticket;
};

export const getTicketsByPhone = async (phone: string) => {
  const index = await readJSON<{ ticketIds: string[] }>(phoneIndexPath(phone), { ticketIds: [] });

  const tickets = await Promise.all(index.data.ticketIds.map(getTicket));

  return tickets.filter((t): t is Ticket => t !== null).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
};
