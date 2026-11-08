"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { QRCodeSVG } from "qrcode.react";
import { toPng } from "html-to-image";
import { Download, Share2, Clapperboard, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { money } from "@/lib/pricing";
import { dateLabel } from "@/lib/schedule";
import type { Ticket } from "@/lib/types";
export function TicketCard({ ticket, url }: { ticket: Ticket; url: string }) {
  const card = useRef<HTMLDivElement>(null);
  const [saving, setSaving] = useState(false);
  async function download() {
    if (!card.current) return;
    setSaving(true);
    try {
      const data = await toPng(card.current, {
        pixelRatio: 2,
        cacheBust: true,
        backgroundColor: "#18181b",
      });
      const link = document.createElement("a");
      link.download = `CineSeat-${ticket.ticketId}.png`;
      link.href = data;
      link.click();
    } catch {
      toast.error(
        "Could not save the image. Please try again or share the ticket link.",
      );
    } finally {
      setSaving(false);
    }
  }
  async function share() {
    try {
      if (navigator.share)
        await navigator.share({
          title: `CineSeat · ${ticket.movieTitle}`,
          url,
        });
      else {
        await navigator.clipboard.writeText(url);
        toast.success("Ticket link copied. Share only with your guests.");
      }
    } catch (error) {
      if ((error as Error).name !== "AbortError")
        toast.error("Sharing is unavailable. Copy the URL from your browser.");
    }
  }
  return (
    <div className="mx-auto max-w-md">
      <div
        ref={card}
        className="overflow-hidden rounded-3xl bg-zinc-900 text-white shadow-2xl"
      >
        <div className="flex items-center justify-between bg-red-600 px-7 py-5">
          <div className="flex items-center gap-2 font-bold">
            <Clapperboard size={21} />
            CineSeat
          </div>
          <span className="text-[9px] uppercase tracking-[.2em]">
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
              <p className="text-[9px] uppercase tracking-[.2em] text-red-400">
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
                <p className="text-[9px] uppercase tracking-widest text-zinc-500">
                  {label}
                </p>
                <p className="mt-1 break-words text-sm font-medium">{value}</p>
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
          <p className="mt-4 text-[10px] text-zinc-400">
            Scan at the entrance. Let the story begin.
          </p>
          <p className="mt-2 font-mono text-[9px] tracking-widest text-zinc-500">
            {ticket.ticketId}
          </p>
        </div>
      </div>
      <div className="mt-6 flex gap-3">
        <Button
          onClick={download}
          disabled={saving}
          className="h-12 flex-1 bg-red-600 text-white hover:bg-red-700"
        >
          {saving ? (
            <Loader2 className="animate-spin" />
          ) : (
            <Download size={16} />
          )}
          Download ticket
        </Button>
        <Button onClick={share} variant="outline" className="h-12">
          <Share2 size={16} />
          Share
        </Button>
      </div>
      <p className="mt-4 text-center text-xs text-muted-foreground">
        Keep this QR private — it allows entry for your entire group.
      </p>
    </div>
  );
}
