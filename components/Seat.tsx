"use client";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { SeatInfo } from "@/lib/types";
type SeatType = { seat: SeatInfo; selected: boolean; taken: boolean; onClick: () => void };

export const Seat = ({ seat, selected, taken, onClick }: SeatType) => {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.88 }}
      disabled={taken}
      onClick={onClick}
      aria-pressed={selected}
      aria-label={`Row ${seat.id[0]} seat ${seat.id.slice(1)}, ${seat.type === "vip" ? "VIP" : "standard"}, ${taken ? "taken" : selected ? "selected" : "available"}`}
      className={cn(
        "h-8 w-8 shrink-0 rounded-t-lg rounded-b border-b-[3px] text-[10px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
        taken
          ? "cursor-not-allowed border-zinc-700 bg-zinc-800/50 text-zinc-600"
          : selected
            ? "border-primary/70 bg-primary text-primary-foreground shadow-md shadow-primary/20"
            : seat.type === "vip"
              ? "border-foreground/50 bg-foreground/15 text-foreground ring-1 ring-inset ring-foreground/35 hover:bg-foreground/25"
              : "border-zinc-500/40 bg-zinc-500/20 text-foreground hover:bg-zinc-500/40",
      )}
    >
      {taken ? "×" : seat.id.slice(1)}
    </motion.button>
  );
};
