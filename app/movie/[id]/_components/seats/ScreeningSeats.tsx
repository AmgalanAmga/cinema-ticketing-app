import { useBooking } from "../panel/BookingContext";
import { SeatAvailabilityError } from "./SeatAvailabilityError";
import { SeatLoading } from "./SeatLoading";
import { SeatMap } from "./SeatMap";
import { SeatSelectionPrompt } from "./SeatSelectionPrompt";

export const ScreeningSeats = () => {
  const { hall, time, availability, started, selected, selectSeat } =
    useBooking();

  if (!time) return <SeatSelectionPrompt />;
  if (availability.isPending) return <SeatLoading />;

  if (availability.isError || started) {
    const message = started
      ? "This screening has started. Choose another time."
      : (availability.error?.message ?? "Could not check available seats.");
    return (
      <SeatAvailabilityError
        message={message}
        onRetry={() => availability.refetch()}
      />
    );
  }

  return (
    <SeatMap
      hall={hall}
      selected={selected}
      taken={availability.data.bookedSeats}
      onToggle={selectSeat}
    />
  );
};
