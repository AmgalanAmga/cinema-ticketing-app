"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
export function CheckIn({
  ticketId,
  disabled,
}: {
  ticketId: string;
  disabled: boolean;
}) {
  const [pin, setPin] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  async function submit(event: React.FormEvent) {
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
  }
  return (
    <form onSubmit={submit} className="mt-8 space-y-3 border-t pt-6">
      <Label htmlFor="pin">Staff access</Label>
      <Input
        id="pin"
        type="password"
        autoComplete="off"
        placeholder="Enter staff PIN"
        value={pin}
        onChange={(e) => setPin(e.target.value)}
        disabled={disabled || busy}
        maxLength={100}
      />
      <Button
        disabled={disabled || busy || !pin}
        className="h-11 w-full bg-red-600 text-white hover:bg-red-700"
      >
        {busy ? "Checking in…" : "Mark as checked-in"}
      </Button>
      <p className="text-xs text-muted-foreground">
        For cinema staff only. Check-in admits all seats on this ticket.
      </p>
    </form>
  );
}
