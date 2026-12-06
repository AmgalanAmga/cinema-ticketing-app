import { PRICES } from "@/constants";
import { cn, money } from "@/utils";

export const SeatLegend = ({ seatCount }: { seatCount: number }) => (
  <>
    <div className="mt-5 flex flex-wrap justify-center gap-5 text-xs text-muted-foreground">
      {[
        ["Available", "bg-zinc-500/30"],
        ["Selected", "bg-primary"],
        ["Taken", "bg-zinc-800"],
        [
          `VIP · ${money(PRICES.vip)}`,
          "bg-amber-500/20 ring-1 ring-inset ring-amber-600/70",
        ],
      ].map(([label, color]) => (
        <span key={label} className="flex items-center gap-2">
          <span className={cn("h-3 w-3 rounded", color)} />
          {label}
        </span>
      ))}
    </div>
    <p className="mt-4 text-center text-xs text-muted-foreground">
      {seatCount} seats · Standard {money(PRICES.standard)} · Select up to 8 ·
      Use arrow keys to move between seats
    </p>
  </>
);
