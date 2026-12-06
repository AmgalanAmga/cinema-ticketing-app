import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { bookTicket } from "@/actions/book-ticket";
import { checkoutSchema } from "@/schemas/booking";
import type { BookingSelection } from "./useBookingSelection";

export const useCheckout = (booking: BookingSelection) => {
  const {
    movieId,
    title,
    poster,
    hall,
    date,
    time,
    selectedSeats,
    total,
    availability,
    clearSeats,
    setIsCheckoutOpen,
  } = booking;

  const router = useRouter();
  const form = useForm<CheckoutFieldsData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { name: "", phone: "" },
  });

  const submitBooking = async (values: CheckoutFieldsData) => {
    try {
      const result = await bookTicket({
        ...values,
        movieId,
        movieTitle: title,
        poster,
        date,
        time,
        hall,
        seats: selectedSeats,
        total,
      });

      if ("error" in result) {
        if ("conflict" in result && result.conflict) {
          clearSeats();
          availability.refresh();
          setIsCheckoutOpen(false);
        }

        throw new Error(result.error);
      }

      clearSeats();
      toast.success("Your movie night is booked!");
      router.push(`/ticket/${result.ticketId}`);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Connection lost. Please try again.";

      form.setError("root", { message });
      toast.error(message);
    }
  };

  return {
    register: form.register,
    handleSubmit: form.handleSubmit,
    errors: form.formState.errors,
    isSubmitting: form.formState.isSubmitting,
    submitBooking,
  };
};
