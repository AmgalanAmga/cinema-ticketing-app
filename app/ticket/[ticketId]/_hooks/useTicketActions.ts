import { toast } from "sonner";
import { toPng } from "html-to-image";
import { useRef, useState } from "react";

export const useTicketActions = (ticket: Ticket, url: string) => {
  const card = useRef<HTMLDivElement>(null);
  const [saving, setSaving] = useState(false);

  const download = async () => {
    if (!card.current) return;
    setSaving(true);
    try {
      const data = await toPng(card.current, {
        pixelRatio: 2,
        cacheBust: true,
        backgroundColor: getComputedStyle(card.current).backgroundColor,
      });
      const link = document.createElement("a");
      link.download = `Framehouse-${ticket.ticketId}.png`;
      link.href = data;
      link.click();
    } catch {
      toast.error("Could not save the image. Please try again or share the ticket link.");
    } finally {
      setSaving(false);
    }
  };

  const share = async () => {
    try {
      if (navigator.share)
        await navigator.share({
          title: `Framehouse · ${ticket.movieTitle}`,
          url,
        });
      else {
        await navigator.clipboard.writeText(url);
        toast.success("Ticket link copied. Share only with your guests.");
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      toast.error("Sharing is unavailable. Copy the URL from your browser.");
    }
  };

  return { card, saving, download, share };
};
