import Image from "next/image";
import { QRCodeSVG } from "qrcode.react";
import { Clapperboard } from "lucide-react";
import { money } from "@/lib/pricing";
import { dateLabel } from "@/lib/schedule";
type TicketPassType = {
  ticket: Ticket;
  url: string;
};

export const TicketPass = ({
  ticket,
  url,
}: TicketPassType) => (
  <>
    <div className="flex items-center justify-between bg-red-950 px-7 py-5">
      <div className="flex items-center gap-2 font-bold">
        <Clapperboard size={21} />
        CineSeat
      </div>
      <span className="text-xs uppercase tracking-widest">
        Admit {ticket.seats.length}
      </span>
    </div>
    <div className="p-7">
      <div className="flex gap-5">
        {ticket.poster && (
          <Image
            src={`https://image.tmdb.org/t/p/w185${ticket.poster}`}
            alt={ticket.movieTitle}
            width={80}
            height={120}
            className="rounded-lg object-cover"
          />
        )}
        <div>
          <p className="text-xs uppercase tracking-widest text-stone-300">
            Your next great escape
          </p>
          <h2 className="mt-2 text-2xl font-bold leading-tight">
            {ticket.movieTitle}
          </h2>
          <p className="mt-3 text-xs text-zinc-400">
            Hall {ticket.hall} · {ticket.seats.length} guests
          </p>
        </div>
      </div>
      <div className="mt-7 grid grid-cols-2 gap-6">
        {[
          ["Date", dateLabel(ticket.date)],
          [
            "Showtime",
            `${ticket.time} – ${ticket.endTime}${ticket.endTime < ticket.time ? " (+1 day)" : ""}`,
          ],
          ["Seats", ticket.seats.map((s) => s.id).join(", ")],
          ["Total", money(ticket.total)],
          ["Guest", ticket.name],
          ["Phone", ticket.phone],
        ].map(([label, value]) => (
          <div key={label}>
            <p className="text-xs uppercase tracking-widest text-zinc-500">
              {label}
            </p>
            <p className="mt-1 wrap-words text-sm font-medium">{value}</p>
          </div>
        ))}
      </div>
    </div>
    <div className="relative border-t-2 border-dashed border-zinc-700">
      <span className="absolute -left-3 -top-3 h-6 w-6 rounded-full bg-background" />
      <span className="absolute -right-3 -top-3 h-6 w-6 rounded-full bg-background" />
    </div>
    <div className="flex flex-col items-center px-7 py-7">
      <div className="rounded-xl bg-white p-3">
        <QRCodeSVG value={url} size={155} level="M" marginSize={1} />
      </div>
      <p className="mt-4 text-xs text-zinc-400">
        Scan at the entrance. Let the story begin.
      </p>
      <p className="mt-2 font-mono text-xs tracking-widest text-zinc-500">
        {ticket.ticketId}
      </p>
    </div>
  </>
);
