"use server";

import { BlobPreconditionFailedError } from "@vercel/blob";
import { readReservedTicket, saveJSON, ticketPath } from "@/storage";

export const checkIn = async (ticketId: string, pin: string) => {
  try {
    const staffPin = process.env.STAFF_PIN;
    if (!staffPin || pin !== staffPin) return { error: "Incorrect staff PIN." };

    const file = await readReservedTicket(ticketId);

    if (!file) return { error: "Ticket not found." };

    const ticket = file.data;
    if (ticket.status === "used") return { error: "This ticket has already been checked in." };

    await saveJSON(ticketPath(ticketId), { ...ticket, status: "used" }, file.etag);
    return { status: "used" };
  } catch (cause) {
    if (cause instanceof BlobPreconditionFailedError) return { error: "Ticket changed during check-in. Please scan again." };
    throw new Error("Could not check in this ticket.", { cause });
  }
};
