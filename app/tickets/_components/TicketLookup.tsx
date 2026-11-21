"use client";

import { useState } from "react";
import { Ticket as TicketIcon } from "lucide-react";
import { TicketLookupForm } from "./TicketLookupForm";
import { TicketLookupResults } from "./TicketLookupResults";

export const TicketLookup = () => {
  const [tickets, setTickets] = useState<Ticket[] | null>(null);

  return (
    <div className="mx-auto max-w-xl px-5 py-16">
      <TicketIcon size={36} className="mb-6 text-accent-ink" />
      <h1 className="mt-2 text-4xl font-bold tracking-tight">My tickets</h1>
      <p className="mb-8 mt-3 text-sm leading-6 text-muted-foreground">Find your bookings with the phone number you used at checkout.</p>

      <TicketLookupForm onResults={setTickets} />

      <TicketLookupResults tickets={tickets} />
    </div>
  );
};
