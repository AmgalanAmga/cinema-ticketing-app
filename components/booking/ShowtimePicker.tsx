"use client";
import { Button } from "@/components/ui/button";
import { BookingDatePicker } from "./BookingDatePicker";
export type Slot = { time: string; endTime: string; started: boolean };

type ShowtimePickerType = {
  days: string[];
  date: string;
  time: string;
  slots: Slot[];
  onDate: (d: string) => void;
  onTime: (t: string) => void;
};

export const ShowtimePicker = ({
  days,
  date,
  time,
  slots,
  onDate,
  onTime,
}: ShowtimePickerType) => {
  return (
    <div>
      <BookingDatePicker days={days} date={date} onDate={onDate} />
      <div className="flex flex-wrap gap-3">
        {slots.map((slot) => {
          const selectTime = () => onTime(slot.time);
          return (
            <Button
              key={slot.time}
              disabled={slot.started}
              variant="outline"
              onClick={selectTime}
              className={`h-12 ${time === slot.time ? "border-primary bg-primary/10 text-accent-ink" : ""}`}
            >
              {slot.time} – {slot.endTime}
              {slot.time === "22:00" && <span className="text-xs">+1 day</span>}
              {slot.started && <span className="text-xs">Started</span>}
            </Button>
          );
        })}
      </div>
      {slots.length === 0 && (
        <p className="rounded-xl border border-dashed p-6 text-sm text-muted-foreground">
          Not showing this day. Try another date for your movie night.
        </p>
      )}
    </div>
  );
};
