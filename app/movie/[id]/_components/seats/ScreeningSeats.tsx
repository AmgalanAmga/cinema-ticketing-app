import { SeatMap } from "./SeatMap";
import { SeatLoading } from "./SeatLoading";
import { SeatSelectionPrompt } from "./SeatSelectionPrompt";
import type { BookingSelection } from "../../_hooks/useBookingSelection";

type ScreeningSeatsProps = { booking: BookingSelection };

export const ScreeningSeats = ({ booking }: ScreeningSeatsProps) => {
  const { hall, time, availability, selectedSeatIds, toggleSeat } = booking;

  if (!time) return <SeatSelectionPrompt />;
  if (availability.isLoading) return <SeatLoading />;

  return <SeatMap hall={hall} selectedSeatIds={selectedSeatIds} bookedSeatIds={availability.bookedSeatIds} onToggleSeat={toggleSeat} />;
};
