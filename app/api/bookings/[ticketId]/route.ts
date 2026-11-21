import { getTicket } from "@/storage";
import { apiError, json } from "@/lib/api";
import { publicTicket } from "@/lib/public-ticket";

export const dynamic = "force-dynamic";

export const GET = async (_: Request, { params }: RouteContext<"/api/bookings/[ticketId]">) => {
  try {
    const { ticketId } = await params;

    const ticket = await getTicket(ticketId);

    return ticket ? json(publicTicket(ticket)) : json({ error: "Ticket not found." }, 404);
  } catch (error) {
    return apiError(error);
  }
};
