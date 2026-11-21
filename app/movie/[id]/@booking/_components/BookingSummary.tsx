import { Armchair, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui";
import { dateLabel, money } from "@/utils";

import { useBooking } from "./BookingContext";

type BookingSummaryProps = { hall: HallId };

export const BookingSummary = ({ hall }: BookingSummaryProps) => {
  const { date, time, seats, total, ready, setCheckout } = useBooking();
  const onContinue = () => setCheckout(true);
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2 text-sm font-semibold">
        <Armchair size={18} className="text-accent-ink" />
        Your selection
      </div>
      <p className="text-sm text-muted-foreground">
        {dateLabel(date, "EEE, MMM d, yyyy")} · {time || "Choose a showtime"} · Hall {hall}
      </p>
      <div className="flex flex-wrap gap-2">
        {seats.length ? (
          seats.map((s) => (
            <span
              key={s.id}
              className={`rounded-lg border px-3 py-2 text-xs ${s.type === "vip" ? "border-foreground/40 text-foreground" : "border-primary/30 text-accent-ink"}`}
            >
              {s.id} · {money(s.price)}
            </span>
          ))
        ) : (
          <p className="text-sm text-muted-foreground">
            Your perfect seats are waiting.
          </p>
        )}
      </div>
      <div className="flex items-center justify-between border-t pt-4">
        <span className="text-sm text-muted-foreground">
          {seats.length} {seats.length === 1 ? "seat" : "seats"}
        </span>
        <strong className="text-2xl">{money(total)}</strong>
      </div>
      <Button
        className="h-12 w-full bg-primary text-primary-foreground hover:bg-primary/90"
        disabled={!ready || seats.length === 0}
        onClick={onContinue}
      >
        Continue <ArrowRight size={16} />
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        Seats are reserved when you confirm your booking.
      </p>
    </div>
  );
};
