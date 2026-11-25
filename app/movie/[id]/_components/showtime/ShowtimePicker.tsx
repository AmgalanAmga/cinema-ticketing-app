"use client";
import { Button } from "@/components/ui";
import { BookingDatePicker } from "./BookingDatePicker";

type ShowtimePickerType = {
  days: string[];
  date: string;
  time: string;
  dailyTime: string;
  started: boolean;
  onDate: (d: string) => void;
  onTime: (t: string) => void;
};

export const ShowtimePicker = ({ days, date, time, dailyTime, started, onDate, onTime }: ShowtimePickerType) => {
  return (
    <div>
      <BookingDatePicker days={days} date={date} onDate={onDate} />
      <Button
        disabled={started}
        variant="outline"
        onClick={() => onTime(dailyTime)}
        className={`h-12 ${time === dailyTime ? "border-primary bg-primary/10 text-primary dark:text-stone-200" : ""}`}
      >
        {dailyTime}
        {started && <span className="text-xs">Started</span>}
      </Button>
    </div>
  );
};
