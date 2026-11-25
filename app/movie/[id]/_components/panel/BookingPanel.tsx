"use client";
import { TIMEZONE } from "@/constants";
import { ScreeningSeats } from "../seats/ScreeningSeats";
import { ShowtimePicker } from "../showtime/ShowtimePicker";
import { BookingSummary } from "../summary/BookingSummary";
import { Checkout } from "../checkout/Checkout";
import { MobileBookingSummary } from "../summary/MobileBookingSummary";
import { type BookingPanelType } from "../../_hooks";
import { BookingProvider, useBooking } from "./BookingContext";

export const BookingPanel = (props: BookingPanelType) => (
  <BookingProvider {...props}>
    <BookingContent {...props} />
  </BookingProvider>
);

const BookingContent = ({ movieId, title, hall, days, dailyTime }: BookingPanelType) => {
  const { date, chooseDate, time, chooseTime, checkout, setCheckout, availability, started, seats, total, clear } = useBooking();
  const summary = <BookingSummary hall={hall} />;
  const handleSeatConflict = () => {
    clear();
    availability.refetch();
  };
  return (
    <section id="booking" className="scroll-mt-24">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary dark:text-stone-200">01</span>
        <h2 className="text-xl font-semibold">Pick your moment</h2>
        <span className="ml-auto text-xs text-muted-foreground">{TIMEZONE}</span>
      </div>
      <ShowtimePicker days={days} date={date} time={time} dailyTime={dailyTime} started={started} onDate={chooseDate} onTime={chooseTime} />
      <div className="mt-12 grid grid-cols-1 gap-8 lg:flex">
        <div className="min-w-0 lg:flex-1">
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary dark:text-stone-200">02</span>
            <h2 className="text-xl font-semibold">Find your favorite seat</h2>
            <span className="ml-auto text-xs text-muted-foreground">Hall {hall}</span>
          </div>
          <ScreeningSeats hall={hall} />
        </div>
        <aside className="hidden lg:block lg:w-75 lg:shrink-0">
          <div className="sticky top-28 rounded-2xl border bg-card p-6">{summary}</div>
        </aside>
      </div>
      <MobileBookingSummary total={total} count={seats.length}>
        {summary}
      </MobileBookingSummary>
      <Checkout
        hall={hall}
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
