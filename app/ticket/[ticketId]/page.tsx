export const dynamic = "force-dynamic";
import { TicketCard } from "./_components";
import { loadTicket } from "./_libs/ticket-page";

export const metadata = {
  title: "Your ticket",
  robots: { index: false, follow: false },
};

const TicketPage = async ({ params }: PageProps<"/ticket/[ticketId]">) => {
  const { ticketId } = await params;

  const ticket = await loadTicket(ticketId);
  const base = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const ticketUrl = new URL(`ticket/${ticketId}/details`, base.endsWith("/") ? base : base + "/");

  return (
    <div className="px-5 py-12">
      <div className="mb-8 text-center">
        <p className="text-xs uppercase tracking-widest text-accent-ink">The big screen is calling</p>
        <h1 className="mt-3 text-3xl font-bold">Your movie night, confirmed.</h1>
        <p className="mt-3 text-sm text-muted-foreground">Before you leave, download your ticket or take a screenshot with the QR code visible. You’ll need it at the entrance.</p>
      </div>

      <TicketCard ticket={ticket} url={ticketUrl.href} />
    </div>
  );
};

export default TicketPage;
