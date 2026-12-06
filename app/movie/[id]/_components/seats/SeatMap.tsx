"use client";
import { useMemo } from "react";
import { HALLS } from "@/constants";
import { getHallSeats } from "@/lib";
import { SeatRow } from "./SeatRow";
import { SeatLegend } from "./SeatLegend";

type SeatMapProps = {
  hall: HallId;
  selectedSeatIds: string[];
  bookedSeatIds: string[];
  onToggleSeat: (seatId: string) => void;
};

export const SeatMap = ({ hall, selectedSeatIds, bookedSeatIds, onToggleSeat }: SeatMapProps) => {
  const hallConfig = HALLS[hall];
  const { seatById, seatCount } = useMemo(() => {
    const seats = getHallSeats(hall);
    const seatById = new Map(seats.map((seat) => [seat.id, seat] as const));

    return { seatById, seatCount: seats.length };
  }, [hall]);

  return (
    <div>
      <div className="overflow-x-auto rounded-2xl border bg-card px-4 py-10">
        <div className="mx-auto w-max min-w-100">
          <div className="mx-auto mb-10 w-4/5">
            <div className="h-8 rounded-t-full border-t-2 border-primary/60 bg-gradient-to-b from-primary/10 to-transparent" />
            <p className="text-center text-xs uppercase tracking-widest text-muted-foreground">Screen this way</p>
          </div>
          <div className="space-y-3">
            {Array.from({ length: hallConfig.rows }, (_, rowIndex) => (
              <SeatRow
                key={rowIndex}
                hallConfig={hallConfig}
                rowIndex={rowIndex}
                seatById={seatById}
                selectedSeatIds={selectedSeatIds}
                bookedSeatIds={bookedSeatIds}
                onToggleSeat={onToggleSeat}
              />
            ))}
          </div>
        </div>
      </div>
      <SeatLegend seatCount={seatCount} />
    </div>
  );
};
