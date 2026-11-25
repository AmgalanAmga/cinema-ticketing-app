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
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          movieId,
          date,
          time,
          hall,
          seats,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        if (response.status === 409) {
          onConflict();
          onOpenChange(false);
        }
        throw new Error(data.error || "Could not create your booking.");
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
