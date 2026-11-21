import { findTickets } from "../_lib/find-tickets";
import { useState } from "react";
import { phoneSchema } from "@/lib/validation";

export const useTicketLookup = (onResults: (tickets: Ticket[] | null) => void) => {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const search = async (event: React.FormEvent) => {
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
      const tickets = await findTickets(phone);
      onResults(tickets);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return { phone, setPhone, busy, error, search };
};
