"use client";
import { useState } from "react";
import Link from "next/link";
import { Ticket as TicketIcon, ArrowRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { phoneSchema } from "@/lib/validation";
export const TicketLookup = () => {
  const [phone, setPhone] = useState("");
  const [tickets, setTickets] = useState<Ticket[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const search = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    const parsed = phoneSchema.safeParse(phone);
    if (!parsed.success) {
      setError(parsed.error.issues[0].message);
      return;
    }
    setBusy(true);
    setTickets(null);
    try {
      const response = await fetch(`/api/bookings?phone=${encodeURIComponent(phone)}`, { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setTickets(data.tickets);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Please try again.");
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="mx-auto max-w-xl px-5 py-16">
      <TicketIcon size={36} className="mb-6 text-accent-ink" />
      <h1 className="mt-2 text-4xl font-bold tracking-tight">My tickets</h1>
      <p className="mb-8 mt-3 text-sm leading-6 text-muted-foreground">
        Find your bookings with the phone number you used at checkout.
      </p>
      <form onSubmit={search} className="space-y-3 rounded-2xl border bg-card p-6">
        <Label htmlFor="lookup-phone">Phone number</Label>
        <Input
          id="lookup-phone"
          type="tel"
          autoComplete="tel-national"
          inputMode="numeric"
          pattern="[0-9]{8}"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="99112233"
          className="h-12"
          required
        />
        <p className="text-xs text-muted-foreground">Enter your 8-digit phone number.</p>
        <Button disabled={busy} className="h-11 w-full bg-primary text-primary-foreground hover:bg-primary/90">
          <Search size={16} />
          {busy ? "Finding your tickets…" : "Find my tickets"}
        </Button>
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
      </form>
      <div className="mt-7 space-y-3" aria-live="polite">
        {tickets?.length === 0 && (
          <div className="rounded-xl border border-dashed p-10 text-center">
            <p>No tickets found.</p>
            <p className="mt-2 text-sm text-muted-foreground">Check your number or book your next movie.</p>
          </div>
        )}
        {tickets?.map((t) => (
          <Link
            key={t.ticketId}
            href={`/ticket/${t.ticketId}`}
            className="flex items-center justify-between gap-4 rounded-xl border bg-card p-5 transition hover:border-primary/50"
          >
            <div>
              <h2 className="font-semibold">{t.movieTitle}</h2>
              <p className="mt-2 text-xs text-muted-foreground">
                {t.date} · {t.time} – {t.endTime} · Hall {t.hall}
              </p>
              <p className="mt-2 text-xs text-accent-ink">Seats {t.seats.map((s) => s.id).join(", ")}</p>
            </div>
            <ArrowRight size={18} />
          </Link>
        ))}
      </div>
    </div>
  );
};
