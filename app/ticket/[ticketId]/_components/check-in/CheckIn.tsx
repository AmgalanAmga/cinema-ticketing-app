"use client";

import { useCheckIn } from "../../_hooks/useCheckIn";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

type CheckInType = {
  ticketId: string;
  disabled: boolean;
};

export const CheckIn = ({ ticketId, disabled }: CheckInType) => {
  const { pin, setPin, busy, checkedIn, submit } = useCheckIn(ticketId);

  const handlePinChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setPin(e.target.value);

  return (
    <form
      onSubmit={submit}
      className="mt-6 rounded-xl border border-foreground/15 bg-card p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-semibold">Staff admission</h2>
        <span
          role="status"
          className="rounded-md border px-3 py-1 text-sm font-medium"
        >
          {disabled
            ? "Already checked in"
            : checkedIn
              ? "Checked in"
              : "Awaiting check-in"}
        </span>
      </div>
      {disabled || checkedIn ? (
        <p className="mt-2 text-sm text-muted-foreground">
          {disabled
            ? "This ticket has already been used."
            : "Returning to the scanner…"}
        </p>
      ) : (
        <div className="mt-5 border-t pt-4">
          <Label htmlFor="pin">Staff PIN</Label>
          <div className="mt-2 flex flex-col gap-2 sm:flex-row">
            <Input
              id="pin"
              value={pin}
              type="password"
              autoComplete="off"
              onChange={handlePinChange}
              disabled={busy}
              className="h-12 sm:max-w-72"
            />
            <Button disabled={busy || !pin} className="h-12 px-6">
              {busy ? "Checking in…" : "Check in ticket"}
            </Button>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            Checking in admits everyone on this ticket.
          </p>
        </div>
      )}
    </form>
  );
};
