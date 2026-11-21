import { dateLabel } from "@/utils";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type TicketLookupResultsType = {
  tickets: Ticket[] | null;
};

export const TicketLookupResults = ({ tickets }: TicketLookupResultsType) => (
  <div className="mt-7 space-y-3">
    {tickets?.length === 0 && (
      <div className="rounded-xl border border-dashed p-10 text-center">
        <p>No tickets found.</p>
        <p className="mt-2 text-sm text-muted-foreground">Check your number or book your next movie.</p>
      </div>
    )}

    {tickets?.map((ticket) => (
      <Link
        key={ticket.ticketId}
        href={`/ticket/${ticket.ticketId}`}
        className="flex items-center justify-between gap-4 rounded-xl border bg-card p-5 transition hover:border-primary/50"
      >
        <div>
          <h2 className="font-semibold">{ticket.movieTitle}</h2>
          <p className="mt-2 text-xs text-muted-foreground">
            {dateLabel(ticket.date, "EEE, MMM d, yyyy")} · {ticket.time} – {ticket.endTime} · Hall {ticket.hall}
          </p>
          <p className="mt-2 text-xs text-accent-ink">Seats {ticket.seats.map((seat) => seat.id).join(", ")}</p>
        </div>
        <ArrowRight size={18} />
      </Link>
    ))}
  </div>
);
