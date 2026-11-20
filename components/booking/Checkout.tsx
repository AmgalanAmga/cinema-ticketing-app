"use client";
import { Loader2, ShieldCheck } from "lucide-react";
import { money } from "@/lib/pricing";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useCheckout, type CheckoutType } from "./useCheckout";
import { CheckoutFields } from "./CheckoutFields";
export const Checkout = ({
  open,
  onOpenChange,
  movieId,
  title,
  date,
  time,
  seats,
  onConflict,
  onSuccess,
}: CheckoutType) => {
  const { register, handleSubmit, errors, isSubmitting, submit } = useCheckout({
    movieId,
    date,
    time,
    seats,
    onConflict,
    onSuccess,
    onOpenChange,
  });
  const changeOpenState = (value: boolean) => {
    if (!isSubmitting) onOpenChange(value);
  };
  return (
    <Dialog open={open} onOpenChange={changeOpenState}>
      <DialogContent className="max-h-9/10 overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl">You’re almost there.</DialogTitle>
          <DialogDescription>
            Add your details to reserve these seats. No payment is collected in
            this learning app.
          </DialogDescription>
        </DialogHeader>
        <div className="rounded-xl border bg-muted/30 p-4">
          <p className="font-semibold">{title}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            {date} · {time} · Seats {seats.map((s) => s.id).join(", ")}
          </p>
          <div className="mt-4 flex justify-between border-t pt-3 text-sm">
            <span>{seats.length} tickets</span>
            <strong>{money(seats.reduce((sum, s) => sum + s.price, 0))}</strong>
          </div>
        </div>
        <form onSubmit={handleSubmit(submit)} className="space-y-4">
          <CheckoutFields register={register} errors={errors} />
          {errors.root && (
            <p role="alert" className="text-sm text-accent-ink">
              {errors.root.message}
            </p>
          )}
          <Button
            disabled={isSubmitting || seats.length === 0}
            className="h-12 w-full bg-primary text-primary-foreground hover:bg-primary/90"
          >
            {isSubmitting ? (
              <Loader2 className="animate-spin" />
            ) : (
              <ShieldCheck />
            )}
            {isSubmitting
              ? "Reserving your seats…"
              : `Confirm booking · ${money(seats.reduce((sum, s) => sum + s.price, 0))}`}
          </Button>
          <p className="text-center text-xs text-muted-foreground">
            Keep your ticket link private. Your QR code is your entry pass.
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
};
