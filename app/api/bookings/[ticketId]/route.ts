import { getTicket, publicTicket, apiError, json } from "@/lib/server";
export const dynamic = "force-dynamic";
type GETType = { params: Promise<{ ticketId: string }> };

export const GET = async (_: Request, { params }: GETType) => {
  try {
    const { ticketId } = await params;
    const ticket = await getTicket(ticketId);
    return ticket ? json(publicTicket(ticket)) : json({ error: "Ticket not found." }, 404);
  } catch (error) {
    return apiError(error);
  }
};
