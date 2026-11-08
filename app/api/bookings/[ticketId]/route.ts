import { getTicket } from "@/lib/storage";
import { ticketIdSchema, maskPhone } from "@/lib/validation";
import { apiError, json } from "@/lib/api";
export const dynamic = "force-dynamic";
export async function GET(
  _: Request,
  { params }: { params: Promise<{ ticketId: string }> },
) {
  try {
    const { ticketId } = await params;
    ticketIdSchema.parse(ticketId);
    const ticket = await getTicket(ticketId);
    return ticket
      ? json({ ...ticket, phone: maskPhone(ticket.phone), email: undefined })
      : json({ error: "Ticket not found." }, 404);
  } catch (error) {
    return apiError(error);
  }
}
