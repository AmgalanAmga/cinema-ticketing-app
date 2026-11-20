import { TicketCard } from "@/components/tickets/TicketCard";
import { loadTicket } from "@/lib/ticket-page";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Your ticket",
  robots: { index: false, follow: false },
};
type TicketPageType = { params: Promise<{ ticketId: string }> };

const TicketPage = async ({ params }: TicketPageType) => {
  const { ticketId } = await params;
  const ticket = await loadTicket(ticketId);
  const base = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const ticketUrl = new URL(`ticket/${ticketId}/details`, base.endsWith("/") ? base : base + "/");
  return (
    <div className="px-5 py-12">
      <div className="mb-8 text-center">
        <p className="text-[10px] uppercase tracking-[.2em] text-accent-ink">The big screen is calling</p>
        <h1 className="mt-3 text-3xl font-bold">Your movie night, confirmed.</h1>
        <p className="mt-3 text-sm text-muted-foreground">Save your ticket and we’ll see you at the cinema.</p>
      </div>
      <TicketCard ticket={ticket} url={ticketUrl.href} />
    </div>
  );
};

export default TicketPage;
