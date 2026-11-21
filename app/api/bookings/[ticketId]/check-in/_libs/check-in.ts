import { slotEnd } from "@/lib";
import { getTicket, serialized, updateJSON } from "@/lib/server";

export const markCheckedIn = async (ticketId: string) => {
  return serialized(async () => {
    const ticket = await getTicket(ticketId);
    if (!ticket) throw new Error("Ticket not found.");
    await updateJSON<Ticket>(`tickets/${ticketId}.json`, ticket, (old) => {
      if (old.status === "used") throw new Error("This ticket has already been checked in.");
      if (slotEnd(old.date, old.time) <= Date.now()) throw new Error("This ticket has expired.");
      return { ...old, status: "used" };
    });
    return { ...ticket, status: "used" as const };
  });
};
