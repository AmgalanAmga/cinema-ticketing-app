import { bookTicket } from "@/actions/book-ticket";
import { z } from "zod";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { checkoutSchema } from "@/schemas/booking";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";

export type CheckoutType = {
  date: string;
  time: string;
  open: boolean;
  title: string;
  movieId: number;
  hall: HallId;
  seats: SeatInfo[];
  onSuccess: () => void;
  onConflict: () => void;
  onOpenChange: (open: boolean) => void;
};

export type CheckoutFieldsData = z.infer<typeof checkoutSchema>;

export const useCheckout = ({ movieId, hall, date, time, seats, onConflict, onSuccess, onOpenChange }: Omit<CheckoutType, "open" | "title">) => {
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
      const data = await bookTicket({ ...values, movieId, date, time, hall, seats });
      if ("error" in data) {
        if ("conflict" in data && data.conflict) {
          onConflict();
          onOpenChange(false);
        }
        throw new Error(data.error);
      }
      onSuccess();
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
