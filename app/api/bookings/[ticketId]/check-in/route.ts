import { slotEnd } from "@/lib";
import { getTicket } from "@/storage";
import { markCheckedIn } from "./_libs/check-in";
import { checkInSchema } from "./_schemas/check-in";
import { apiError, json } from "@/lib/api";

export const dynamic = "force-dynamic";

export const PATCH = async (request: Request, { params }: RouteContext<"/api/bookings/[ticketId]/check-in">) => {
  try {
    const { pin } = checkInSchema.parse(await request.json());

    if (pin !== process.env.STAFF_PIN) return json({ error: "Incorrect staff PIN." }, 403);

    const { ticketId } = await params;
    const ticket = await getTicket(ticketId);

    if (!ticket) return json({ error: "Ticket not found." }, 404);

    if (ticket.status === "used") return json({ error: "This ticket has already been checked in." }, 409);
    
    if (slotEnd(ticket.date, ticket.time) <= Date.now()) return json({ error: "This ticket has expired." }, 400);

    try {
      await markCheckedIn(ticketId);
    } catch (error) {
      if (error instanceof Error && (error.message.includes("already") || error.message.includes("expired"))) {
        return json({ error: error.message }, 409);
      }
      throw error;
    }

    return json({ status: "used" });
  } catch (error) {
    return apiError(error);
  }
};
