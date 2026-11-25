import { useState } from "react";
import Image from "next/image";
import { Film } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { dateLabel, money } from "@/utils";

type TicketPassProps = { ticket: Ticket; url: string; showCode: boolean };

export const TicketPass = ({ ticket, url, showCode }: TicketPassProps) => {
  const [failedPoster, setFailedPoster] = useState<string | null>(null);

  return (
    <>
      <div className="bg-card text-card-foreground">
        <div className="flex items-center justify-between gap-3 bg-primary px-4 py-2 text-sm text-primary-foreground">
          <span className="inline-flex items-center gap-2 font-semibold">
            <Film size={16} /> CineSeat
          </span>
          <span className="font-mono text-xs uppercase tracking-wider">
            Admit {ticket.seats.length}
          </span>
        </div>
        <div className="flex items-center gap-4 p-4">
          <div className="relative aspect-[2/3] w-20 shrink-0 overflow-hidden rounded bg-muted ring-1 ring-border">
            {ticket.poster && ticket.poster !== failedPoster ? (
              <Image
                src={`https://image.tmdb.org/t/p/w500${ticket.poster}`}
                alt={`${ticket.movieTitle} poster`}
                fill
                sizes="80px"
                loading="eager"
                className="object-contain"
                onError={() => setFailedPoster(ticket.poster)}
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-1 p-1 text-center">
                <Film aria-hidden size={28} />
                <span className="line-clamp-3 break-words text-xs">
                  {ticket.movieTitle}
                </span>
              </div>
            )}
          </div>
          <div className="min-w-0">
            <h2 className="mb-2 break-words font-heading text-lg font-semibold leading-tight">
              {ticket.movieTitle}
            </h2>
            <p className="text-sm text-muted-foreground">
              {dateLabel(ticket.date, "EEEE, MMMM d, yyyy")}
            </p>
          </div>
        </div>
        <div className="border-t border-border px-4 py-3">
          <dl className="flex flex-wrap gap-x-5 gap-y-2">
            <div>
              <dt className="text-xs text-muted-foreground">Showtime</dt>
              <dd className="text-lg font-semibold tabular-nums">
                {ticket.time}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Hall</dt>
              <dd className="text-lg font-semibold">{ticket.hall}</dd>
            </div>
            <div className="min-w-0">
              <dt className="text-xs text-muted-foreground">Seats</dt>
              <dd className="mt-1 flex flex-wrap gap-1.5">
                {ticket.seats.map(({ id }) => (
                  <span
                    key={id}
                    className="rounded border border-border bg-muted px-2 py-0.5 font-mono text-sm"
                  >
                    {id}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </div>
      <div className="flex flex-col gap-3 border-t border-dashed border-border bg-muted/50 p-4 text-card-foreground">
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground">Ticket holder</p>
          <p className="break-words text-base font-semibold">{ticket.name}</p>
          <p className="text-sm text-muted-foreground">{ticket.phone}</p>
          <p className="mt-2 text-sm">
            Total <strong className="ml-2">{money(ticket.total)}</strong>
          </p>
          <p className="mt-2 break-all font-mono text-xs text-muted-foreground">
            {ticket.ticketId}
          </p>
        </div>
        {showCode && (
          <figure className="flex flex-col items-center border-t border-border pt-3 text-center">
            <QRCodeSVG
              value={url}
              size={164}
              marginSize={4}
              level="M"
              title="Ticket QR code for admission"
            />
            <figcaption className="mt-1 text-xs font-medium">
              Scan at the entrance
            </figcaption>
          </figure>
        )}
      </div>
    </>
  );
};
