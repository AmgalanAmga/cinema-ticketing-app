import { useState } from "react";
import { phoneSchema } from "@/schemas/booking";
import { findTickets } from "@/actions/find-tickets";

export const useTicketLookup = (onResults: (tickets: Ticket[] | null) => void) => {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const search = async (event: React.SubmitEvent) => {
    event.preventDefault();
    setError("");

    const parsed = phoneSchema.safeParse(phone);
    if (!parsed.success) {
      setError(parsed.error.issues[0].message);
      return;
    }

    setBusy(true);
    onResults(null);

    try {
      const result = await findTickets(phone);
      if ("error" in result) throw new Error(result.error);
      const tickets = result.tickets;
      onResults(tickets);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return { phone, setPhone, busy, error, search };
};
