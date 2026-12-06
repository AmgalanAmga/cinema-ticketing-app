import { Armchair, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, dateLabel, money } from "@/utils";
import type { BookingSelection } from "../../_hooks/useBookingSelection";

type BookingSummaryProps = { booking: BookingSelection };

export const BookingSummary = ({ booking }: BookingSummaryProps) => {
  const {
    hall,
    date,
    time,
    selectedSeats,
    total,
    canContinue,
    setIsCheckoutOpen,
  } = booking;

  const openCheckout = () => setIsCheckoutOpen(true);

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2 text-sm font-semibold">
        <Armchair size={18} className="text-primary dark:text-stone-200" />
        Your selection
      </div>
      <p className="text-sm text-muted-foreground">
        {dateLabel(date, "EEE, MMM d, yyyy")} · {time || "Choose a showtime"} ·
        Hall {hall}
      </p>
      <div className="flex flex-wrap gap-2">
        {selectedSeats.length ? (
          selectedSeats.map((seat) => (
            <span
              key={seat.id}
              className={cn(
                "rounded-lg border px-3 py-2 text-xs",
                seat.type === "vip"
                  ? "border-foreground/40 text-foreground"
                  : "border-primary/30 text-primary dark:text-stone-200",
              )}
            >
              {seat.id} · {money(seat.price)}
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
          {selectedSeats.length} {selectedSeats.length === 1 ? "seat" : "seats"}
        </span>
        <strong className="text-2xl">{money(total)}</strong>
      </div>
      <Button
        className="h-12 w-full bg-primary text-primary-foreground hover:bg-primary/90"
        disabled={!canContinue || selectedSeats.length === 0}
        onClick={openCheckout}
      >
        Continue <ArrowRight size={16} />
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        Seats are reserved when you confirm your booking.
      </p>
    </div>
  );
};
