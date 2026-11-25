import { checkIn } from "@/actions/check-in";
import { toast } from "sonner";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export const useCheckIn = (ticketId: string) => {
  const [pin, setPin] = useState("");
  const [busy, setBusy] = useState(false);
  const [checkedIn, setCheckedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (!checkedIn) return;
    const timer = window.setTimeout(() => router.replace("/scan"), 2000);
    return () => window.clearTimeout(timer);
  }, [checkedIn, router]);

  const submit = async (event: React.SubmitEvent) => {
    event.preventDefault();
    if (busy || checkedIn) return;
    setBusy(true);

    try {
      const result = await checkIn(ticketId, pin);
      if ("error" in result) throw new Error(result.error);
      toast.success("Ticket checked in. Returning to scanner…");
      setPin("");
      setCheckedIn(true);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to check in.");
    } finally {
      setBusy(false);
    }
  };

  return { pin, setPin, busy, checkedIn, submit };
};
