"use client";

import { Button } from "@/components/ui";
import { useQrScanner } from "../_hooks";
import { Camera, ScanLine } from "lucide-react";

const labels = {
  idle: "Enable camera",
  scanning: "Stop camera",
  starting: "Starting camera…",
  stopping: "Stopping camera…",
  failed: "Camera unavailable",
};

export const QrScanner = () => {
  const { status, error, start, stop } = useQrScanner();

  const active = status === "scanning";
  const busy = status === "starting" || status === "stopping";

  return (
    <div className="rounded-2xl border bg-card p-6">
      <div className="relative min-h-72 overflow-hidden rounded-xl bg-black">
        <div id="qr-reader" className="w-full" />
        {!active && !busy && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-zinc-500">
            <ScanLine size={60} strokeWidth={1} />
            <p className="text-xs">Position the ticket QR inside the frame</p>
          </div>
        )}
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm text-accent-ink">
          {error}
        </p>
      )}

      <Button
        onClick={active ? stop : start}
        disabled={busy || status === "failed"}
        className="mt-5 h-12 w-full bg-primary text-primary-foreground hover:bg-primary/90"
      >
        <Camera size={17} />
        {labels[status]}
      </Button>

      <p className="mt-4 text-xs leading-5 text-muted-foreground">
        Camera access requires HTTPS or localhost. Scan only CineSeat tickets. The camera stops after a successful scan.
      </p>
    </div>
  );
};
