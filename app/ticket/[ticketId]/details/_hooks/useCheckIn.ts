import { checkIn } from "@/actions/check-in";
import { toast } from "sonner";
import { useState } from "react";
import { useRouter } from "next/navigation";

export const useCheckIn = (ticketId: string) => {
  const [pin, setPin] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const submit = async (event: React.SubmitEvent) => {
    event.preventDefault();
    setBusy(true);

    try {
      const result = await checkIn(ticketId, pin);
      if ("error" in result) throw new Error(result.error);
      toast.success("Checked in. Enjoy the movie!");
      setPin("");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to check in.");
    } finally {
      setBusy(false);
    }
  };

  return { pin, setPin, busy, submit };
};
