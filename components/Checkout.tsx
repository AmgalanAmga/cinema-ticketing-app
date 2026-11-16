"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2, ShieldCheck } from "lucide-react";
import { checkoutSchema } from "@/lib/validation";
import { money } from "@/lib/pricing";
import type { SeatInfo } from "@/lib/types";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
type Fields = z.infer<typeof checkoutSchema>;
type CheckoutType = {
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

export function Checkout({
  open,
  onOpenChange,
  movieId,
  title,
  date,
  time,
  seats,
  onConflict,
  onSuccess,
}: CheckoutType) {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<Fields>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { name: "", phone: "", email: "" },
  });
  async function submit(values: Fields) {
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
  }
  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        if (!isSubmitting) onOpenChange(value);
      }}
    >
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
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
          {(
            [
              {
                key: "name",
                label: "Full name",
                placeholder: "Your full name",
                type: "text",
                complete: "name",
              },
              {
                key: "phone",
                label: "Phone number",
                placeholder: "+976 9911 2233",
                type: "tel",
                complete: "tel",
              },
              {
                key: "email",
                label: "Email (optional)",
                placeholder: "you@example.com",
                type: "email",
                complete: "email",
              },
            ] as const
          ).map((field) => (
            <div key={field.key} className="space-y-2">
              <Label htmlFor={field.key}>
                {field.label}
                {field.key !== "email" && (
                  <span className="text-red-500"> *</span>
                )}
              </Label>
              <Input
                id={field.key}
                {...register(field.key)}
                type={field.type}
                autoComplete={field.complete}
                placeholder={field.placeholder}
                aria-invalid={!!errors[field.key]}
                aria-describedby={`${field.key}-help`}
                className="h-11"
              />
              <p
                id={`${field.key}-help`}
                className={`text-xs ${errors[field.key] ? "text-red-500" : "text-muted-foreground"}`}
              >
                {errors[field.key]?.message ||
                  (field.key === "phone"
                    ? "8 Mongolian digits, or include your country code."
                    : "")}
              </p>
            </div>
          ))}
          {errors.root && (
            <p role="alert" className="text-sm text-red-500">
              {errors.root.message}
            </p>
          )}
          <Button
            disabled={isSubmitting || seats.length === 0}
            className="h-12 w-full bg-red-600 text-white hover:bg-red-700"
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
          <p className="text-center text-[10px] text-muted-foreground">
            Keep your ticket link private. Your QR code is your entry pass.
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
}
