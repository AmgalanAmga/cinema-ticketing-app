import { TicketCard } from "./_components";
import { loadTicket } from "./_libs/ticket-page";
import { CheckIn } from "./_components/check-in/CheckIn";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Your ticket",
  robots: { index: false, follow: false },
};

const TicketPage = async ({ params, searchParams }: PageProps<"/ticket/[ticketId]">) => {
  const { ticketId } = await params;

  const ticket = await loadTicket(ticketId);
  const showCheckIn = (await searchParams).qr === "1";

  const base = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const ticketUrl = new URL(`ticket/${ticketId}?qr=1`, base.endsWith("/") ? base : base + "/");

  return (
    <section className="mx-auto max-w-sm px-4 py-6 sm:py-8">
      <h1 className="mb-5 text-lg font-semibold tracking-tight sm:text-xl">
        {showCheckIn ? "Ticket check-in" : "Booking confirmed"}
      </h1>
      <TicketCard ticket={ticket} url={ticketUrl.href} showActions={!showCheckIn} />
      {showCheckIn && <CheckIn ticketId={ticketId} disabled={ticket.status === "used"} />}
    </section>
  );
};

export default TicketPage;
