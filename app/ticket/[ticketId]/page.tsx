import { TicketCard } from "@/components/ticket-card";
import { loadTicket } from "@/lib/ticket-page";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Your ticket",
  robots: { index: false, follow: false },
};
export default async function TicketPage({
  params,
}: {
  params: Promise<{ ticketId: string }>;
}) {
  const { ticketId } = await params;
  const ticket = await loadTicket(ticketId);
  const base = (
    process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
  ).replace(/\/$/, "");
  return (
    <div className="px-5 py-12">
      <div className="mb-8 text-center">
        <p className="text-[10px] uppercase tracking-[.2em] text-red-500">
          The big screen is calling
        </p>
        <h1 className="mt-3 text-3xl font-bold">
          Your movie night, confirmed.
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Save your ticket and we’ll see you at the cinema.
        </p>
      </div>
      <TicketCard ticket={ticket} url={`${base}/ticket/${ticketId}/details`} />
    </div>
  );
}
