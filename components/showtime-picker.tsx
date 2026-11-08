"use client";
import { Button } from "@/components/ui/button";
import { dateLabel } from "@/lib/schedule";
export type Slot = { time: string; endTime: string; started: boolean };
export function ShowtimePicker({
  days,
  date,
  time,
  slots,
  onDate,
  onTime,
}: {
  days: string[];
  date: string;
  time: string;
  slots: Slot[];
  onDate: (d: string) => void;
  onTime: (t: string) => void;
}) {
  return (
    <div>
      <div
        className="mb-5 flex gap-2 overflow-x-auto pb-2"
        aria-label="Watch date"
      >
        {days.map((d, i) => (
          <Button
            key={d}
            onClick={() => onDate(d)}
            variant={date === d ? "default" : "outline"}
            aria-pressed={date === d}
            className={`h-16 min-w-24 flex-col rounded-xl ${date === d ? "bg-red-600 text-white hover:bg-red-700" : ""}`}
          >
            <span className="text-[10px] uppercase opacity-70">
              {i === 0
                ? "Today"
                : i === 1
                  ? "Tomorrow"
                  : dateLabel(d).split(",")[0]}
            </span>
            <span>{dateLabel(d).split(",").slice(1).join(",")}</span>
          </Button>
        ))}
      </div>
      <div className="flex flex-wrap gap-3">
        {slots.map((slot) => (
          <Button
            key={slot.time}
            disabled={slot.started}
            variant="outline"
            aria-pressed={time === slot.time}
            onClick={() => onTime(slot.time)}
            className={`h-12 ${time === slot.time ? "border-red-500 bg-red-500/10 text-red-500" : ""}`}
          >
            {slot.time} – {slot.endTime}
            {slot.time === "22:00" && (
              <span className="text-[9px]">+1 day</span>
            )}
            {slot.started && <span className="text-[10px]">Started</span>}
          </Button>
        ))}
      </div>
      {slots.length === 0 && (
        <p className="rounded-xl border border-dashed p-6 text-sm text-muted-foreground">
          Not showing this day. Try another date for your movie night.
        </p>
      )}
    </div>
  );
}
