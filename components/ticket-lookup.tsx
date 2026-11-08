"use client";
import { useState } from "react";
import Link from "next/link";
import { Ticket, ArrowRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { phoneSchema } from "@/lib/validation";
import type { Ticket as Booking } from "@/lib/types";
export function TicketLookup() {
  const [phone, setPhone] = useState("");
  const [tickets, setTickets] = useState<Booking[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function search(event: React.FormEvent) {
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
      const response = await fetch(
        `/api/bookings?phone=${encodeURIComponent(phone)}`,
        { cache: "no-store" },
      );
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setTickets(data.tickets);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="mx-auto max-w-xl px-5 py-16">
      <Ticket size={36} className="mb-6 text-red-500" />
      <p className="text-[10px] uppercase tracking-[.2em] text-red-500">
        Your stories, saved
      </p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight">My tickets</h1>
      <p className="mb-8 mt-3 text-sm leading-6 text-muted-foreground">
        Your next movie night is just a phone number away. Use the number you
        entered at checkout.
      </p>
      <form
        onSubmit={search}
        className="space-y-3 rounded-2xl border bg-card p-6"
      >
        <Label htmlFor="lookup-phone">Phone number</Label>
        <Input
          id="lookup-phone"
          type="tel"
          autoComplete="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+976 9911 2233"
          className="h-12"
          required
        />
        <p className="text-xs text-muted-foreground">
          Include your country code, or enter 8 Mongolian digits.
        </p>
        <Button
          disabled={busy}
          className="h-11 w-full bg-red-600 text-white hover:bg-red-700"
        >
          <Search size={16} />
          {busy ? "Finding your tickets…" : "Find my tickets"}
        </Button>
        {error && (
          <p role="alert" className="text-sm text-red-500">
            {error}
          </p>
        )}
      </form>
      <div className="mt-7 space-y-3" aria-live="polite">
        {tickets?.length === 0 && (
          <div className="rounded-xl border border-dashed p-10 text-center">
            <p>No tickets found.</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Check your number or book your next movie.
            </p>
          </div>
        )}
        {tickets?.map((t) => (
          <Link
            key={t.ticketId}
            href={`/ticket/${t.ticketId}`}
            className="flex items-center justify-between gap-4 rounded-xl border bg-card p-5 transition hover:border-red-500/50"
          >
            <div>
              <h2 className="font-semibold">{t.movieTitle}</h2>
              <p className="mt-2 text-xs text-muted-foreground">
                {t.date} · {t.time} – {t.endTime} · Hall {t.hall}
              </p>
              <p className="mt-2 text-xs text-red-500">
                Seats {t.seats.map((s) => s.id).join(", ")}
              </p>
            </div>
            <ArrowRight size={18} />
          </Link>
        ))}
      </div>
    </div>
  );
}
