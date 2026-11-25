import Link from "next/link";
import { dateLabel } from "@/utils";
import { loadTicket } from "../_libs/ticket-page";
import { CheckIn } from "./_components/CheckIn";
import { getTicketStatus } from "./_libs/ticket-status";
import { CircleCheck, Clock3, Ticket as TicketIcon } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Ticket details",
  robots: { index: false, follow: false },
};

const Details = async ({ params }: PageProps<"/ticket/[ticketId]/details">) => {
  const { ticketId } = await params;
  const ticket = await loadTicket(ticketId);
  const status = getTicketStatus(ticket);

  return (
    <div className="mx-auto max-w-lg px-5 py-14">
      <div className="rounded-2xl border bg-card p-7 shadow-xl">
        <div
          className={`mb-7 flex items-center gap-2 rounded-xl p-4 text-sm font-semibold ${status === "Valid" ? "bg-emerald-500/10 text-emerald-500" : "bg-muted text-foreground"}`}
        >
          {status === "Valid" ? <CircleCheck size={20} /> : <Clock3 size={20} />} {status} ticket
        </div>

        <TicketIcon className="mb-3 text-accent-ink" />
        <h1 className="text-3xl font-bold">{ticket.movieTitle}</h1>

        <dl className="mt-6 space-y-4 text-sm">
          {[
            ["Hall", ticket.hall],
            ["Date", dateLabel(ticket.date)],
            ["Showtime", `${ticket.time} – ${ticket.endTime}${ticket.endTime < ticket.time ? " (next day)" : ""}`],
            ["Seats", ticket.seats.map((s) => s.id).join(", ")],
            ["Guest", ticket.name],
            ["Phone", ticket.phone],
          ].map(([key, value]) => (
            <div key={key} className="flex justify-between gap-6">
              <dt className="text-muted-foreground">{key}</dt>
              <dd className="text-right font-medium">{value}</dd>
            </div>
          ))}
        </dl>
        <CheckIn ticketId={ticketId} disabled={status !== "Valid"} />
      </div>
      
      <Link href={`/ticket/${ticketId}`} className="mt-6 block text-center text-sm text-accent-ink">
        View downloadable ticket
      </Link>
    </div>
  );
};

export default Details;
