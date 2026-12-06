import { cn } from "@/utils";
import { Seat } from "./Seat";

type SeatRowProps = {
  hallConfig: Hall;
  rowIndex: number;
  allSeats: SeatInfo[];
  selectedSeatIds: string[];
  bookedSeatIds: string[];
  onToggleSeat: (seatId: string) => void;
};

export const SeatRow = ({
  hallConfig,
  rowIndex,
  allSeats,
  selectedSeatIds,
  bookedSeatIds,
  onToggleSeat,
}: SeatRowProps) => {
  const rowLabel = String.fromCharCode(65 + rowIndex);
  const isVipRow = hallConfig.vipRows.includes(rowLabel);
  return (
    <div
      role="group"
      className={cn(
        "flex items-center justify-center gap-2 rounded-lg px-2 py-1",
        isVipRow && "bg-amber-500/10",
      )}
    >
      <span className="flex w-8 flex-col items-center text-xs text-muted-foreground">
        {rowLabel}
        {isVipRow && (
          <span className="font-bold text-amber-800 dark:text-amber-300">
            VIP
          </span>
        )}
      </span>
      {Array.from({ length: hallConfig.columns }, (_, columnIndex) => {
        const seatId = `${rowLabel}${columnIndex + 1}`;
        const seatInfo = allSeats.find((seat) => seat.id === seatId);
        const toggleSeat = () => onToggleSeat(seatId);
        return (
          <div
            key={seatId}
            className={cn(
              hallConfig.aislesAfter.includes(columnIndex + 1) && "mr-5",
            )}
          >
            {seatInfo ? (
              <Seat
                seat={seatInfo}
                isSelected={selectedSeatIds.includes(seatId)}
                isBooked={bookedSeatIds.includes(seatId)}
                onClick={toggleSeat}
              />
            ) : (
              <div className="h-8 w-8" />
            )}
          </div>
        );
      })}
      <span className="ml-4 w-3 text-xs text-muted-foreground">{rowLabel}</span>
    </div>
  );
};
