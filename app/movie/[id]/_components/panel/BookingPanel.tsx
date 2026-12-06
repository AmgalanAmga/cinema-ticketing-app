"use client";
import { BookingStepHeading } from "./BookingStepHeading";
import { TIMEZONE } from "@/constants";
import { ScreeningSeats } from "../seats/ScreeningSeats";
import { ShowtimePicker } from "../showtime/ShowtimePicker";
import { BookingSummary } from "../summary/BookingSummary";
import { Checkout } from "../checkout/Checkout";
import { MobileBookingSummary } from "../summary/MobileBookingSummary";
import { useBookingSelection } from "../../_hooks";
import { BookingContext } from "./BookingContext";

export const BookingPanel = (props: BookingPanelProps) => {
  const booking = useBookingSelection(props);

  return (
    <BookingContext.Provider value={booking}>
      <section id="booking" className="scroll-mt-24">
        <BookingStepHeading
          step="01"
          title="Pick your moment"
          detail={TIMEZONE}
        />
        <ShowtimePicker />
        <div className="mt-12 grid grid-cols-1 gap-8 lg:flex">
          <div className="min-w-0 lg:flex-1">
            <BookingStepHeading
              step="02"
              title="Find your favorite seat"
              detail={`Hall ${booking.hall}`}
            />
            <ScreeningSeats />
          </div>
          <aside className="hidden lg:block lg:w-75 lg:shrink-0">
            <div className="sticky top-28 rounded-2xl border bg-card p-6">
              <BookingSummary />
            </div>
          </aside>
        </div>
        <MobileBookingSummary />
        <Checkout />
      </section>
    </BookingContext.Provider>
  );
};
