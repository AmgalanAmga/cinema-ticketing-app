"use client";

import { useTicketActions } from "../_hooks/useTicketActions";
import { TicketPass } from "./TicketPass";
import { Button } from "@/components/ui/button";
import { Download, Share2, Loader2 } from "lucide-react";

type TicketCardType = { ticket: Ticket; url: string };

export const TicketCard = ({ ticket, url }: TicketCardType) => {
  const { card, saving, download, share } = useTicketActions(ticket, url);

  return (
    <div className="mx-auto max-w-md">
      <div ref={card} className="overflow-hidden rounded-3xl bg-zinc-900 text-white shadow-2xl">
        <TicketPass ticket={ticket} url={url} />
      </div>
      <div className="mt-6 flex gap-3">
        <Button onClick={download} disabled={saving} className="h-12 flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
          {saving ? <Loader2 className="animate-spin" /> : <Download size={16} />}
          Download ticket
        </Button>
        <Button onClick={share} variant="outline" className="h-12">
          <Share2 size={16} />
          Share
        </Button>
      </div>
      <p className="mt-4 text-center text-xs text-muted-foreground">Keep this QR private — it allows entry for your entire group.</p>
    </div>
  );
};
