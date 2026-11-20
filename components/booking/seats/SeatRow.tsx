import { Seat } from "./Seat";

type SeatRowProps = {
  config: Hall;
  rowIndex: number;
  seats: SeatInfo[];
  selected: string[];
  taken: string[];
  onToggle: (id: string) => void;
};

export const SeatRow = ({
  config,
  rowIndex,
  seats,
  selected,
  taken,
  onToggle,
}: SeatRowProps) => {
  const row = String.fromCharCode(65 + rowIndex);
  const isVipRow = config.vipRows.includes(row);
  return (
    <div
      role="group"
      aria-label={`Row ${row}, ${isVipRow ? "VIP" : "standard"}`}
      className={`flex items-center justify-center gap-2 rounded-lg px-2 py-1 ${isVipRow ? "bg-amber-500/10" : ""} ${config.staggered && rowIndex % 2 ? "translate-x-3" : ""}`}
    >
      <span className="flex w-8 flex-col items-center text-[10px] text-muted-foreground">
        {row}
        {isVipRow && (
          <span className="font-bold text-amber-800 dark:text-amber-300">
            VIP
          </span>
        )}
      </span>
      {Array.from({ length: config.columns }, (_, c) => {
        const id = `${row}${c + 1}`;
        const seat = seats.find((s) => s.id === id);
        return (
          <div
            key={id}
            className={config.aislesAfter.includes(c + 1) ? "mr-5" : ""}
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
      <span className="ml-4 w-3 text-[10px] text-muted-foreground">{row}</span>
    </div>
  );
};
