import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
export const useCheckIn = (ticketId: string) => {
  const [pin, setPin] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    try {
      const res = await fetch(`/api/bookings/${ticketId}/check-in`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin }),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error);
      toast.success("Checked in. Enjoy the movie!");
      setPin("");
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to check in.",
      );
    } finally {
      setBusy(false);
    }
  };
  return { pin, setPin, busy, submit };
};
