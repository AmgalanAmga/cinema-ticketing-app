"use client";
import { Loader2, ShieldCheck } from "lucide-react";
import { dateLabel, money } from "@/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useCheckout } from "../../_hooks";
import type { BookingSelection } from "../../_hooks/useBookingSelection";
import { CheckoutFields } from "./CheckoutFields";

type CheckoutProps = { booking: BookingSelection };

export const Checkout = ({ booking }: CheckoutProps) => {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    title,
    date,
    time,
    selectedSeats,
    total,
  } = booking;
  const { register, handleSubmit, errors, isSubmitting, submitBooking } =
    useCheckout(booking);

  const changeOpenState = (isOpen: boolean) => {
    if (!isSubmitting) setIsCheckoutOpen(isOpen);
  };

  return (
    <Dialog open={isCheckoutOpen} onOpenChange={changeOpenState}>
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
            {dateLabel(date, "EEE, MMM d, yyyy")} · {time} · Seats{" "}
            {selectedSeats.map((seat) => seat.id).join(", ")}
          </p>
          <div className="mt-4 flex justify-between border-t pt-3 text-sm">
            <span>{selectedSeats.length} tickets</span>
            <strong>{money(total)}</strong>
          </div>
        </div>
        <form onSubmit={handleSubmit(submitBooking)} className="space-y-4">
          <CheckoutFields register={register} errors={errors} />
          {errors.root && (
            <p
              role="alert"
              className="text-sm text-primary dark:text-stone-200"
            >
              {errors.root.message}
            </p>
          )}
          <Button
            disabled={isSubmitting || selectedSeats.length === 0}
            className="h-12 w-full bg-primary text-primary-foreground hover:bg-primary/90"
          >
            {isSubmitting ? (
              <Loader2 className="animate-spin" />
            ) : (
              <ShieldCheck />
            )}
            {isSubmitting
              ? "Reserving your seats…"
              : `Confirm booking · ${money(total)}`}
          </Button>
          <p className="text-center text-xs text-muted-foreground">
            Keep your ticket link private. Your QR code is your entry pass.
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
};
