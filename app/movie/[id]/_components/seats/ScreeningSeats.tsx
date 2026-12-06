import { useBooking } from "../panel/BookingContext";
import { SeatAvailabilityError } from "./SeatAvailabilityError";
import { SeatLoading } from "./SeatLoading";
import { SeatMap } from "./SeatMap";
import { SeatSelectionPrompt } from "./SeatSelectionPrompt";

export const ScreeningSeats = () => {
  const {
    hall,
    time,
    availability,
    screeningHasStarted,
    selectedSeatIds,
    toggleSeat,
  } = useBooking();

  if (!time) return <SeatSelectionPrompt />;
  if (availability.isLoading) return <SeatLoading />;

  if (availability.hasError || screeningHasStarted) {
    const message = screeningHasStarted
      ? "This screening has started. Choose another time."
      : (availability.errorMessage ?? "Could not check available seats.");
    return (
      <SeatAvailabilityError message={message} onRetry={availability.refresh} />
    );
  }

  return (
    <SeatMap
      hall={hall}
      selectedSeatIds={selectedSeatIds}
      bookedSeatIds={availability.bookedSeatIds}
      onToggleSeat={toggleSeat}
    />
  );
};
