"use client";

import { useCheckIn } from "../_hooks/useCheckIn";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

type CheckInType = {
  ticketId: string;
  disabled: boolean;
};

export const CheckIn = ({ ticketId, disabled }: CheckInType) => {
  const { pin, setPin, busy, submit } = useCheckIn(ticketId);

  const handlePinChange = (e: React.ChangeEvent<HTMLInputElement>) => setPin(e.target.value);

  return (
    <form onSubmit={submit} className="mt-8 space-y-3 border-t pt-6">
      <Label htmlFor="pin">Staff access</Label>

      <Input id="pin" value={pin} type="password" autoComplete="off" placeholder="Enter staff PIN" onChange={handlePinChange} disabled={disabled || busy} />

      <Button disabled={disabled || busy || !pin} className="h-11 w-full bg-primary text-primary-foreground hover:bg-primary/90">
        {busy ? "Checking in…" : "Mark as checked-in"}
      </Button>

      <p className="text-xs text-muted-foreground">For cinema staff only. Check-in admits all seats on this ticket.</p>
    </form>
  );
};
