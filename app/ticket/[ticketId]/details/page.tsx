import Link from "next/link";
import { CircleCheck, Clock3, Ticket as TicketIcon } from "lucide-react";
import { loadTicket } from "@/lib/ticket-page";
import { hasSlotEnded, dateLabel } from "@/lib/schedule";
import { CheckIn } from "@/components/check-in";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Ticket details",
  robots: { index: false, follow: false },
};
export default async function Details({
  params,
}: {
  params: Promise<{ ticketId: string }>;
}) {
  const { ticketId } = await params;
  const ticket = await loadTicket(ticketId);
  const status =
    ticket.status === "used"
      ? "Already used"
      : hasSlotEnded(ticket.date, ticket.time)
        ? "Expired"
        : "Valid";
  return (
    <div className="mx-auto max-w-lg px-5 py-14">
      <div className="rounded-2xl border bg-card p-7 shadow-xl">
        <div
          className={`mb-7 flex items-center gap-2 rounded-xl p-4 text-sm font-semibold ${status === "Valid" ? "bg-emerald-500/10 text-emerald-500" : "bg-amber-500/10 text-amber-500"}`}
        >
          {status === "Valid" ? (
            <CircleCheck size={20} />
          ) : (
            <Clock3 size={20} />
          )}{" "}
          {status} ticket
        </div>
        <TicketIcon className="mb-3 text-red-500" />
        <h1 className="text-3xl font-bold">{ticket.movieTitle}</h1>
        <dl className="mt-6 space-y-4 text-sm">
          {[
            ["Hall", ticket.hall],
            ["Date", dateLabel(ticket.date)],
            [
              "Showtime",
              `${ticket.time} – ${ticket.endTime}${ticket.endTime < ticket.time ? " (next day)" : ""}`,
            ],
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
      <Link
        href={`/ticket/${ticketId}`}
        className="mt-6 block text-center text-sm text-red-500"
      >
        View downloadable ticket
      </Link>
    </div>
  );
}
