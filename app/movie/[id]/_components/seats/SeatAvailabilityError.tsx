import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export const SeatAvailabilityError = ({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) => (
  <div className="rounded-2xl border p-10 text-center">
    <p role="alert" className="text-sm text-primary dark:text-stone-200">
      {message}
    </p>
    <Button variant="outline" className="mt-4" onClick={onRetry}>
      <RefreshCw size={14} />
      Try again
    </Button>
  </div>
);
