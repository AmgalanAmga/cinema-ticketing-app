import { Armchair, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SeatMap } from "./seats/SeatMap";
import { useBooking } from "./BookingContext";

type ScreeningSeatsProps = { hall: HallId };

export const ScreeningSeats = ({ hall }: ScreeningSeatsProps) => {
  const { time, availability, started, selected, selectSeat } = useBooking();
  const retryAvailability = () => availability.refetch();
  if (!time)
    return (
      <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed text-center">
        <Armchair className="mb-4 text-muted-foreground" size={32} />
        <p className="font-medium">First, choose your showtime.</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Then make yourself comfortable.
        </p>
      </div>
    );
  if (availability.isPending)
    return (
      <div className="flex min-h-72 animate-pulse items-center justify-center rounded-2xl bg-muted text-sm">
        Finding the best seats…
      </div>
    );
  if (availability.isError || started)
    return (
      <div className="rounded-2xl border p-10 text-center">
        <p role="alert" className="text-sm text-accent-ink">
          {started
            ? "This screening has started. Choose another time."
            : availability.error?.message}
        </p>
        <Button variant="outline" className="mt-4" onClick={retryAvailability}>
          <RefreshCw size={14} />
          Try again
        </Button>
      </div>
    );
  return (
    <SeatMap
      hall={hall}
      selected={selected}
      taken={availability.data?.bookedSeats || []}
      onToggle={selectSeat}
    />
  );
};
