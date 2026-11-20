"use client";
import { useRef, useState } from "react";
import { toPng } from "html-to-image";
import { Download, Share2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { TicketPass } from "./TicketPass";
type TicketCardType = { ticket: Ticket; url: string };

export const TicketCard = ({ ticket, url }: TicketCardType) => {
  const card = useRef<HTMLDivElement>(null);
  const [saving, setSaving] = useState(false);
  const download = async () => {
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
  };
  const share = async () => {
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
  };

  return (
    <div className="mx-auto max-w-md">
      <div
        ref={card}
        className="overflow-hidden rounded-3xl bg-zinc-900 text-white shadow-2xl"
      >
        <TicketPass ticket={ticket} url={url} />
      </div>
      <div className="mt-6 flex gap-3">
        <Button
          onClick={download}
          disabled={saving}
          className="h-12 flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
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
};
