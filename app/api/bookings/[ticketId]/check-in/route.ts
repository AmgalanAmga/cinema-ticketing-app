import { timingSafeEqual, createHash } from "node:crypto";
import { z } from "zod";
import { getTicket, markCheckedIn } from "@/lib/storage";
import { slotEnd } from "@/lib/schedule";
import { apiError, json } from "@/lib/api";
import { rateLimited, sameOrigin } from "@/lib/request-checks";
export const dynamic = "force-dynamic";
type PATCHType = { params: Promise<{ ticketId: string }> };

export const PATCH = async (request: Request, { params }: PATCHType) => {
  try {
    if (!sameOrigin(request)) return json({ error: "Invalid request origin." }, 403);
    if (rateLimited(request, "staff", 5)) return json({ error: "Too many attempts. Wait one minute." }, 429);
    const { pin } = z.object({ pin: z.string().min(1).max(100) }).parse(await request.json());
    const secret = process.env.STAFF_PIN;
    if (!secret) return json({ error: "Staff check-in is not configured." }, 503);
    const hash = (value: string) => createHash("sha256").update(value).digest();
    if (!timingSafeEqual(hash(pin), hash(secret))) return json({ error: "Incorrect staff PIN." }, 403);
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
