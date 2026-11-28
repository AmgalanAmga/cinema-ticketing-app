"use client";

import { Button } from "@/components/ui/button";
import { Camera, ScanLine } from "lucide-react";
import { useQrScanner } from "../../_hooks/useQrScanner";

export const TicketCamera = () => {
  const { ref, active, error, start, stop } = useQrScanner();

  return (
    <div className="rounded-2xl border bg-card p-6">
      <div className="relative min-h-72 overflow-hidden rounded-xl bg-black">
        <video ref={ref} muted playsInline className="w-full" />
        {!active && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-zinc-500">
            <ScanLine size={60} strokeWidth={1} />
            <p className="text-xs">Position the ticket QR inside the frame</p>
          </div>
        )}
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm text-primary dark:text-stone-200">
          {error}
        </p>
      )}

      <Button
        onClick={active ? stop : start}
        className="mt-5 h-12 w-full bg-primary text-primary-foreground hover:bg-primary/90"
      >
        <Camera size={17} />
        {active ? "Stop camera" : "Enable camera"}
      </Button>

      <p className="mt-4 text-xs leading-5 text-muted-foreground">
        Camera access requires HTTPS or localhost. Scan only Framehouse tickets. The camera stops after a successful scan.
      </p>
    </div>
  );
};
