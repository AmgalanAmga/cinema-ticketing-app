"use client";
import { useEffect, useState } from "react";
import { Armchair, ArrowRight, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { useSeatStore } from "@/stores/seat-store";
import { useSeats } from "@/hooks/use-seats";
import { getHallSeats } from "@/lib/halls.config";
import { isSlotInPast } from "@/lib/schedule";
import { money } from "@/lib/pricing";
import { ShowtimePicker, type Slot } from "./ShowtimePicker";
import { SeatMap } from "./seats/SeatMap";
import { BookingSummary } from "./BookingSummary";
import { Checkout } from "./Checkout";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
type BookingPanelType = {
  movieId: number;
  title: string;
  hall: HallId;
  days: string[];
  schedule: Record<string, Slot[]>;
  timezone: string;
};

export const BookingPanel = ({ movieId, title, hall, days, schedule, timezone }: BookingPanelType) => {
  const [date, setDate] = useState(days[0]);
  const [time, setTime] = useState("");
  const [checkout, setCheckout] = useState(false);
  const [now, setNow] = useState<number | null>(null);
  const { selected, setScreening, toggle, removeTaken, clear } = useSeatStore();
  const availability = useSeats(movieId, date, time);
  const seats = getHallSeats(hall).filter((s) => selected.includes(s.id));
  const total = seats.reduce((sum, s) => sum + s.price, 0);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 10000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    setScreening(`${movieId}/${date}/${time}`);
  }, [movieId, date, time, setScreening]);
  useEffect(() => {
    if (availability.data) {
      const taken = availability.data.bookedSeats;
      if (useSeatStore.getState().selected.some((s) => taken.includes(s))) toast.info("A selected seat was just booked. Your selection has been updated.");
      removeTaken(taken);
    }
  }, [availability.data, removeTaken]);
  const slots = schedule[date].map((s) => ({
    ...s,
    started: now === null ? s.started : isSlotInPast(date, s.time, now, timezone),
  }));
  const started = slots.find((s) => s.time === time)?.started;
  const ready = !!time && !started && !availability.isPending && !availability.isError;
  const selectSeat = (id: string) => {
    if (selected.length === 8 && !selected.includes(id)) {
      toast.info("You can choose up to 8 seats per booking.");
      return;
    }
    toggle(id);
  };
  const summary = (
    <BookingSummary date={date} time={time} hall={hall} seats={seats} total={total} ready={ready} onContinue={() => setCheckout(true)} />
  );
  return (
    <section id="booking" className="scroll-mt-24">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-accent-ink">01</span>
        <h2 className="text-xl font-semibold">Pick your moment</h2>
        <span className="ml-auto text-xs text-muted-foreground">{timezone}</span>
      </div>
      <ShowtimePicker
        days={days}
        date={date}
        time={time}
        slots={slots}
        onDate={(d) => {
          setDate(d);
          setTime("");
        }}
        onTime={setTime}
      />
      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0">
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-accent-ink">02</span>
            <h2 className="text-xl font-semibold">Find your favorite seat</h2>
            <span className="ml-auto text-xs text-muted-foreground">Hall {hall}</span>
          </div>
          {!time ? (
            <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed text-center">
              <Armchair className="mb-4 text-muted-foreground" size={32} />
              <p className="font-medium">First, choose your showtime.</p>
              <p className="mt-2 text-sm text-muted-foreground">Then make yourself comfortable.</p>
            </div>
          ) : availability.isPending ? (
            <div className="flex min-h-72 animate-pulse items-center justify-center rounded-2xl bg-muted text-sm">Finding the best seats…</div>
          ) : availability.isError || started ? (
            <div className="rounded-2xl border p-10 text-center">
              <p role="alert" className="text-sm text-accent-ink">
                {started ? "This screening has started. Choose another time." : availability.error?.message}
              </p>
              <Button variant="outline" className="mt-4" onClick={() => availability.refetch()}>
                <RefreshCw size={14} />
                Try again
              </Button>
            </div>
          ) : (
            <SeatMap hall={hall} selected={selected} taken={availability.data?.bookedSeats || []} onToggle={selectSeat} />
          )}
        </div>
        <aside className="hidden lg:block">
          <div className="sticky top-28 rounded-2xl border bg-card p-6">{summary}</div>
        </aside>
      </div>
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t bg-background/95 px-5 py-4 backdrop-blur lg:hidden">
        <div aria-live="polite">
          <strong>{money(total)}</strong>
          <p className="text-xs text-muted-foreground">{seats.length} seats selected</p>
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              Review seats <ArrowRight size={16} />
            </Button>
          </SheetTrigger>
          <SheetContent side="bottom" className="rounded-t-2xl">
            <SheetHeader>
              <SheetTitle>Your movie night</SheetTitle>
            </SheetHeader>
            <div className="p-6">{summary}</div>
          </SheetContent>
        </Sheet>
      </div>
      <Checkout
        open={checkout}
        onOpenChange={setCheckout}
        movieId={movieId}
        title={title}
        date={date}
        time={time}
        seats={seats}
        onConflict={() => {
          clear();
          availability.refetch();
        }}
        onSuccess={clear}
      />
    </section>
  );
};
