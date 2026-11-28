"use client";

import { useTicketActions } from "../../_hooks/useTicketActions";
import { TicketPass } from "./TicketPass";
import { Button } from "@/components/ui/button";
import { Download, Share2, Loader2 } from "lucide-react";

type TicketCardType = { ticket: Ticket; url: string; showActions: boolean };

export const TicketCard = ({ ticket, url, showActions }: TicketCardType) => {
  const { card, saving, download, share } = useTicketActions(
    ticket,
    url.split("?")[0],
  );

  return (
    <div>
      <div
        ref={card}
        className="overflow-hidden rounded-xl border border-border bg-card shadow-sm"
      >
        <TicketPass ticket={ticket} url={url} showCode={showActions} />
      </div>
      {showActions && (
        <div className="mt-4">
          <p className="text-sm leading-relaxed text-muted-foreground">
            <strong className="block text-foreground">
              Save your ticket before you leave.
            </strong>
            Download it or take a screenshot with the QR code visible.
          </p>
          <div className="mt-3 flex shrink-0 gap-2">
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
              {saving ? "Saving…" : "Download ticket"}
            </Button>
            <Button onClick={share} variant="outline" className="h-12">
              <Share2 size={16} />
              Share
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
