import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { checkoutSchema } from "@/lib/validation";

export type CheckoutType = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  movieId: number;
  title: string;
  date: string;
  time: string;
  seats: SeatInfo[];
  onConflict: () => void;
  onSuccess: () => void;
};

export type CheckoutFieldsData = z.infer<typeof checkoutSchema>;
export const useCheckout = ({
  movieId,
  date,
  time,
  seats,
  onConflict,
  onSuccess,
  onOpenChange,
}: Omit<CheckoutType, "open" | "title">) => {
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
          seats: seats.map((s) => s.id),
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
      const message =
        error instanceof Error
          ? error.message
          : "Connection lost. Please try again.";
      setError("root", { message });
      toast.error(message);
    }
  };
  return { register, handleSubmit, errors, isSubmitting, submit };
};
