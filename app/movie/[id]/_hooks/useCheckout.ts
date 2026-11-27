import { bookTicket } from "@/actions/book-ticket";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { checkoutSchema } from "@/schemas/booking";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";

import { useBooking } from "../_components/panel/BookingContext";

export const useCheckout = () => {
  const { movieId, hall, date, time, seats, availability, clear, setCheckout } = useBooking();
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<CheckoutFieldsData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { name: "", phone: "" },
  });

  const submit = async (values: CheckoutFieldsData) => {
    try {
      const data = await bookTicket({
        ...values,
        movieId,
        date,
        time,
        hall,
        seats,
      });
      if ("error" in data) {
        if ("conflict" in data && data.conflict) {
          clear();
          void availability.refetch();
          setCheckout(false);
        }
        throw new Error(data.error);
      }
      clear();
      toast.success("Your movie night is booked!");
      router.push(`/ticket/${data.ticketId}`);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Connection lost. Please try again.";
      setError("root", { message });
      toast.error(message);
    }
  };

  return { register, handleSubmit, errors, isSubmitting, submit };
};
