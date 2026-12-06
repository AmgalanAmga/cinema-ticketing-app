"use client";

import { cn } from "@/utils";
import { motion } from "framer-motion";

type SeatProps = {
  seat: SeatInfo;
  isSelected: boolean;
  isBooked: boolean;
  onClick: () => void;
};

export const Seat = ({ seat, isSelected, isBooked, onClick }: SeatProps) => {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.88 }}
      disabled={isBooked}
      onClick={onClick}
      className={cn(
        "h-8 w-8 shrink-0 rounded-t-lg rounded-b border-b-3 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
        isBooked
          ? "cursor-not-allowed border-zinc-700 bg-zinc-800/50 text-zinc-600"
          : isSelected
            ? "border-primary/70 bg-primary text-primary-foreground shadow-md shadow-primary/20"
            : seat.type === "vip"
              ? "border-amber-600/70 bg-amber-500/20 text-amber-950 ring-1 ring-inset ring-amber-600/70 hover:bg-amber-500/35 dark:text-amber-200"
              : "border-zinc-500/40 bg-zinc-500/20 text-foreground hover:bg-zinc-500/40",
      )}
    >
      {isBooked ? "×" : seat.id.slice(1)}
    </motion.button>
  );
};
