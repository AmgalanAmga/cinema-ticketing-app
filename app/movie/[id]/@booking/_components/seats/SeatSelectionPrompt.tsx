import { Armchair } from "lucide-react";

export const SeatSelectionPrompt = () => (
  <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed text-center">
    <Armchair className="mb-4 text-muted-foreground" size={32} />
    <p className="font-medium">First, choose your showtime.</p>
    <p className="mt-2 text-sm text-muted-foreground">
      Then make yourself comfortable.
    </p>
  </div>
);
