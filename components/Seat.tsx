"use client";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { SeatInfo } from "@/lib/types";
type SeatType = { seat: SeatInfo; selected: boolean; taken: boolean; onClick: () => void };

export function Seat({ seat, selected, taken, onClick }: SeatType) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.88 }}
      disabled={taken}
      onClick={onClick}
      aria-pressed={selected}
      aria-label={`Row ${seat.id[0]} seat ${seat.id.slice(1)}, ${seat.type === "vip" ? "VIP" : "standard"}, ${taken ? "taken" : selected ? "selected" : "available"}`}
      className={cn(
        "h-8 w-8 shrink-0 rounded-t-lg rounded-b border-b-[3px] text-[10px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-400",
        taken
          ? "cursor-not-allowed border-zinc-700 bg-zinc-800/50 text-zinc-600"
          : selected
            ? "border-red-800 bg-red-600 text-white shadow-md shadow-red-600/20"
            : seat.type === "vip"
              ? "border-amber-600/60 bg-amber-500/15 text-amber-500 hover:bg-amber-500/30"
              : "border-zinc-500/40 bg-zinc-500/20 text-foreground hover:bg-zinc-500/40",
      )}
    >
      {taken ? "×" : seat.id.slice(1)}
    </motion.button>
  );
}
