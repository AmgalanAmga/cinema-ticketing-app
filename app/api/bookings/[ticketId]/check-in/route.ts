import { readReservedTicket, saveJSON, ticketPath } from "@/storage";
import { BlobPreconditionFailedError } from "@vercel/blob";
import { checkInSchema } from "./_schemas/check-in";
import { apiError, json } from "@/lib/api";

export const dynamic = "force-dynamic";

export const PATCH = async (request: Request, { params }: RouteContext<"/api/bookings/[ticketId]/check-in">) => {
  try {
    const { pin } = checkInSchema.parse(await request.json());

    if (pin !== process.env.STAFF_PIN) return json({ error: "Incorrect staff PIN." }, 403);

    const { ticketId } = await params;
    const file = await readReservedTicket(ticketId);

    if (!file) return json({ error: "Ticket not found." }, 404);

    const ticket = file.data;
    if (ticket.status === "used") return json({ error: "This ticket has already been checked in." }, 409);

    try {
      await saveJSON(ticketPath(ticketId), { ...ticket, status: "used" }, file.etag);
    } catch (error) {
      if (error instanceof BlobPreconditionFailedError) {
        return json({ error: "Ticket changed during check-in. Please scan again." }, 409);
      }
      throw error;
    }

    return json({ status: "used" });
  } catch (error) {
    return apiError(error);
  }
};
