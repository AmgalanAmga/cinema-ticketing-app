"use client";
import { Armchair, RefreshCw } from "lucide-react";
import { ShowtimePicker } from "./ShowtimePicker";
import { SeatMap } from "./seats/SeatMap";
import { BookingSummary } from "./BookingSummary";
import { Checkout } from "./Checkout";
import { Button } from "@/components/ui/button";
import { MobileBookingSummary } from "./MobileBookingSummary";
import {
  useBookingSelection,
  type BookingPanelType,
} from "./useBookingSelection";
export const BookingPanel = ({
  movieId,
  title,
  hall,
  days,
  schedule,
  timezone,
}: BookingPanelType) => {
  const {
    date,
    setDate,
    time,
    setTime,
    checkout,
    setCheckout,
    availability,
    slots,
    started,
    ready,
    selected,
    selectSeat,
    seats,
    total,
    clear,
  } = useBookingSelection({ movieId, hall, days, schedule, timezone });
  const openCheckout = () => setCheckout(true);
  const summary = (
    <BookingSummary
      date={date}
      time={time}
      hall={hall}
      seats={seats}
      total={total}
      ready={ready}
      onContinue={openCheckout}
    />
  );
  const changeDate = (d: string) => {
    setDate(d);
    setTime("");
  };
  const retryAvailability = () => availability.refetch();
  const handleSeatConflict = () => {
    clear();
    availability.refetch();
  };
  return (
    <section id="booking" className="scroll-mt-24">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-accent-ink">
          01
        </span>
        <h2 className="text-xl font-semibold">Pick your moment</h2>
        <span className="ml-auto text-xs text-muted-foreground">
          {timezone}
        </span>
      </div>
      <ShowtimePicker
        days={days}
        date={date}
        time={time}
        slots={slots}
        onDate={changeDate}
        onTime={setTime}
      />
      <div className="mt-12 grid grid-cols-1 gap-8 lg:flex">
        <div className="min-w-0 lg:flex-1">
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-accent-ink">
              02
            </span>
            <h2 className="text-xl font-semibold">Find your favorite seat</h2>
            <span className="ml-auto text-xs text-muted-foreground">
              Hall {hall}
            </span>
          </div>
          {!time ? (
            <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed text-center">
              <Armchair className="mb-4 text-muted-foreground" size={32} />
              <p className="font-medium">First, choose your showtime.</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Then make yourself comfortable.
              </p>
            </div>
          ) : availability.isPending ? (
            <div className="flex min-h-72 animate-pulse items-center justify-center rounded-2xl bg-muted text-sm">
              Finding the best seats…
            </div>
          ) : availability.isError || started ? (
            <div className="rounded-2xl border p-10 text-center">
              <p role="alert" className="text-sm text-accent-ink">
                {started
                  ? "This screening has started. Choose another time."
                  : availability.error?.message}
              </p>
              <Button
                variant="outline"
                className="mt-4"
                onClick={retryAvailability}
              >
                <RefreshCw size={14} />
                Try again
              </Button>
            </div>
          ) : (
            <SeatMap
              hall={hall}
              selected={selected}
              taken={availability.data?.bookedSeats || []}
              onToggle={selectSeat}
            />
          )}
        </div>
        <aside className="hidden lg:block lg:w-75 lg:shrink-0">
          <div className="sticky top-28 rounded-2xl border bg-card p-6">
            {summary}
          </div>
        </aside>
      </div>
      <MobileBookingSummary total={total} count={seats.length}>
        {summary}
      </MobileBookingSummary>
      <Checkout
        open={checkout}
        onOpenChange={setCheckout}
        movieId={movieId}
        title={title}
        date={date}
        time={time}
        seats={seats}
        onConflict={handleSeatConflict}
        onSuccess={clear}
      />
    </section>
  );
};
