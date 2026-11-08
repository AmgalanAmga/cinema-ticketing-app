"use client";
import { HALLS, getHallSeats } from "@/lib/halls.config";
import type { HallId } from "@/lib/types";
import { Seat } from "./seat";
export function SeatMap({
  hall,
  selected,
  taken,
  onToggle,
}: {
  hall: HallId;
  selected: string[];
  taken: string[];
  onToggle: (id: string) => void;
}) {
  const config = HALLS[hall];
  const seats = getHallSeats(hall);
  return (
    <div>
      <div
        className="overflow-x-auto rounded-2xl border bg-card px-4 py-10"
        onKeyDown={(event) => {
          if (
            !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(
              event.key,
            )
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
          buttons[
            Math.max(0, Math.min(buttons.length - 1, index + delta))
          ]?.focus();
        }}
      >
        <div className="mx-auto w-max min-w-[400px]">
          <div className="mx-auto mb-10 w-4/5">
            <div className="h-8 rounded-t-[50%] border-t-2 border-red-400/60 bg-gradient-to-b from-red-500/10 to-transparent" />
            <p className="text-center text-[9px] uppercase tracking-[.5em] text-muted-foreground">
              Screen this way
            </p>
          </div>
          <div className="space-y-3">
            {Array.from({ length: config.rows }, (_, r) => {
              const row = String.fromCharCode(65 + r);
              return (
                <div
                  key={row}
                  className={`flex items-center justify-center gap-2 ${config.staggered && r % 2 ? "translate-x-3" : ""}`}
                >
                  <span className="mr-4 w-3 text-[10px] text-muted-foreground">
                    {row}
                  </span>
                  {Array.from({ length: config.columns }, (_, c) => {
                    const id = `${row}${c + 1}`;
                    const seat = seats.find((s) => s.id === id);
                    return (
                      <div
                        key={id}
                        className={
                          (config.aislesAfter as readonly number[]).includes(
                            c + 1,
                          )
                            ? "mr-5"
                            : ""
                        }
                      >
                        {seat ? (
                          <Seat
                            seat={seat}
                            selected={selected.includes(id)}
                            taken={taken.includes(id)}
                            onClick={() => onToggle(id)}
                          />
                        ) : (
                          <div className="h-8 w-8" />
                        )}
                      </div>
                    );
                  })}
                  <span className="ml-4 w-3 text-[10px] text-muted-foreground">
                    {row}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap justify-center gap-5 text-[11px] text-muted-foreground">
        {[
          ["Available", "bg-zinc-500/30"],
          ["Selected", "bg-red-600"],
          ["Taken", "bg-zinc-800"],
          ["VIP · $14", "bg-amber-500/60"],
        ].map(([label, color]) => (
          <span key={label} className="flex items-center gap-2">
            <span className={`h-3 w-3 rounded ${color}`} />
            {label}
          </span>
        ))}
      </div>
      <p className="mt-4 text-center text-[10px] text-muted-foreground">
        {seats.length} seats · Standard $8 · Select up to 8 · Use arrow keys to
        move between seats
      </p>
    </div>
  );
}
