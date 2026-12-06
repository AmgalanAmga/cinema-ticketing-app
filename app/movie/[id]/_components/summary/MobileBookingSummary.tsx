import { ArrowRight } from "lucide-react";
import { money } from "@/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { BookingSelection } from "../../_hooks/useBookingSelection";
import { BookingSummary } from "./BookingSummary";

type MobileBookingSummaryProps = { booking: BookingSelection };

export const MobileBookingSummary = ({
  booking,
}: MobileBookingSummaryProps) => {
  const { total, selectedSeats } = booking;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t bg-background/95 px-5 py-4 backdrop-blur lg:hidden">
      <div>
        <strong>{money(total)}</strong>
        <p className="text-xs text-muted-foreground">
          {selectedSeats.length} seats selected
        </p>
      </div>
      <Sheet>
        <SheetTrigger asChild>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            Review seats <ArrowRight size={16} />
          </Button>
        </SheetTrigger>
        <SheetContent side="bottom" className="rounded-t-2xl">
          <SheetHeader>
            <SheetTitle>Your movie night</SheetTitle>
          </SheetHeader>
          <div className="p-6">
            <BookingSummary booking={booking} />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
};
