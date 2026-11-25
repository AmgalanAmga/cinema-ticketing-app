"use server";

import { BlobPreconditionFailedError } from "@vercel/blob";
import { readReservedTicket, saveJSON, ticketPath } from "@/storage";
import { actionError } from "@/lib/action-error";
import { z } from "zod";

export const checkIn = async (ticketId: string, pin: string) => {
  try {
    z.string().min(1).max(100).parse(pin);
    if (pin !== process.env.STAFF_PIN) return { error: "Incorrect staff PIN." };

    const file = await readReservedTicket(ticketId);

    if (!file) return { error: "Ticket not found." };

    const ticket = file.data;
    if (ticket.status === "used") return { error: "This ticket has already been checked in." };

    try {
      await saveJSON(ticketPath(ticketId), { ...ticket, status: "used" }, file.etag);
    } catch (error) {
      if (error instanceof BlobPreconditionFailedError) {
        return { error: "Ticket changed during check-in. Please scan again." };
      }
      throw error;
    }

    return { status: "used" };
  } catch (error) {
    return actionError(error);
  }
};
