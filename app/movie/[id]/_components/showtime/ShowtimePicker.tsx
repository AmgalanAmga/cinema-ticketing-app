"use client";
import { cn } from "@/utils";
import { Button } from "@/components/ui/button";
import type { BookingSelection } from "../../_hooks/useBookingSelection";
import { BookingDatePicker } from "./BookingDatePicker";

type ShowtimePickerProps = { booking: BookingSelection };

export const ShowtimePicker = ({ booking }: ShowtimePickerProps) => {
  const { date, time, dailyTime, screeningHasStarted, selectDate, selectTime } = booking;

  return (
    <div>
      <BookingDatePicker date={date} onDate={selectDate} />
      <Button
        disabled={screeningHasStarted}
        variant="outline"
        onClick={() => selectTime(dailyTime)}
        className={cn("h-12", time === dailyTime && "border-primary bg-primary/10 text-primary dark:text-stone-200")}
      >
        {dailyTime}
        {screeningHasStarted && <span className="text-xs">Started</span>}
      </Button>
    </div>
  );
};
