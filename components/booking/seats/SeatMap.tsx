"use client";
import { HALLS, getHallSeats } from "@/lib/halls.config";
import { SeatRow } from "./SeatRow";
import { SeatLegend } from "./SeatLegend";
type SeatMapType = {
  hall: HallId;
  selected: string[];
  taken: string[];
  onToggle: (id: string) => void;
};

export const SeatMap = ({ hall, selected, taken, onToggle }: SeatMapType) => {
  const config = HALLS[hall];
  const seats = getHallSeats(hall);
  const handleSeatKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (
      !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)
    )
      return;
    const buttons = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>(
        "button:not(:disabled)",
      ),
    );
    const index = buttons.indexOf(event.target as HTMLButtonElement);
    if (index < 0) return;
    event.preventDefault();
    const delta =
      event.key === "ArrowLeft"
        ? -1
        : event.key === "ArrowRight"
          ? 1
          : event.key === "ArrowUp"
            ? -config.columns
            : config.columns;
    buttons[Math.max(0, Math.min(buttons.length - 1, index + delta))]?.focus();
  };
  return (
    <div>
      <div
        className="overflow-x-auto rounded-2xl border bg-card px-4 py-10"
        onKeyDown={handleSeatKeyDown}
      >
        <div className="mx-auto w-max min-w-100">
          <div className="mx-auto mb-10 w-4/5">
            <div className="h-8 rounded-t-full border-t-2 border-primary/60 bg-gradient-to-b from-primary/10 to-transparent" />
            <p className="text-center text-xs uppercase tracking-widest text-muted-foreground">
              Screen this way
            </p>
          </div>
          <div className="space-y-3">
            {Array.from({ length: config.rows }, (_, rowIndex) => (
              <SeatRow
                key={rowIndex}
                config={config}
                rowIndex={rowIndex}
                seats={seats}
                selected={selected}
                taken={taken}
                onToggle={onToggle}
              />
            ))}
          </div>
        </div>
      </div>
      <SeatLegend seatCount={seats.length} />
    </div>
  );
};
