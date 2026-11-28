"use client";
import { cn } from "@/utils";
import { Button } from "@/components/ui/button";
import { useBooking } from "../panel/BookingContext";
import { BookingDatePicker } from "./BookingDatePicker";

export const ShowtimePicker = () => {
  const { days, date, time, dailyTime, started, chooseDate, chooseTime } = useBooking();
  return (
    <div>
      <BookingDatePicker days={days} date={date} onDate={chooseDate} />
      <Button
        disabled={started}
        variant="outline"
        onClick={() => chooseTime(dailyTime)}
        className={cn("h-12", time === dailyTime && "border-primary bg-primary/10 text-primary dark:text-stone-200")}
      >
        {dailyTime}
        {started && <span className="text-xs">Started</span>}
      </Button>
    </div>
  );
};
