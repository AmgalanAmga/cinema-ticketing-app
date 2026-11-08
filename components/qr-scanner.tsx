"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Html5Qrcode } from "html5-qrcode";
import { Camera, ScanLine } from "lucide-react";
import { Button } from "@/components/ui/button";
export function QrScanner() {
  const router = useRouter();
  const scanner = useRef<Html5Qrcode | null>(null);
  const [active, setActive] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      const current = scanner.current;
      if (current?.isScanning) void current.stop().catch(() => undefined);
    };
  }, []);
  async function start() {
    setError("");
    setBusy(true);
    if (!window.isSecureContext) {
      setError(
        "Camera access requires HTTPS or localhost. Open the secure app URL on your phone.",
      );
      setBusy(false);
      return;
    }
    try {
      const cameras = await Html5Qrcode.getCameras();
      if (!cameras.length)
        throw new Error(
          "No camera found. Open this page on a device with a camera.",
        );
      const reader = new Html5Qrcode("qr-reader");
      scanner.current = reader;
      let navigating = false;
      await reader.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: { width: 230, height: 230 } },
        (text) => {
          if (navigating) return;
          try {
            const url = new URL(text);
            const configured = new URL(
              process.env.NEXT_PUBLIC_APP_URL || window.location.origin,
            );
            if (
              ![configured.origin, window.location.origin].includes(
                url.origin,
              ) ||
              url.username ||
              url.password ||
              !/^\/ticket\/[A-Za-z0-9_-]{21}\/details$/.test(url.pathname) ||
              url.search ||
              url.hash
            )
              throw new Error();
            navigating = true;
            void reader
              .stop()
              .then(() => router.push(url.pathname))
              .catch(() => router.push(url.pathname));
          } catch {
            setError(
              "This is not a CineSeat ticket QR. Please scan a ticket from this app.",
            );
          }
        },
        () => {},
      );
      if (!mounted.current) {
        await reader.stop();
        return;
      }
      setActive(true);
    } catch (error) {
      const text = String(error);
      setError(
        /permission|notallowed|denied/i.test(text)
          ? "Camera permission denied. Allow camera access in your browser settings and try again."
          : error instanceof Error
            ? error.message
            : "Unable to start the camera. Check permissions and try again.",
      );
    } finally {
      if (mounted.current) setBusy(false);
    }
  }
  async function stop() {
    setBusy(true);
    try {
      if (scanner.current?.isScanning) await scanner.current.stop();
      setActive(false);
    } catch {
      setError("Could not stop the camera. Refresh this page.");
    } finally {
      setBusy(false);
    }
  }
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
        <p role="alert" className="mt-4 text-sm text-red-500">
          {error}
        </p>
      )}
      <Button
        onClick={active ? stop : start}
        disabled={busy}
        className="mt-5 h-12 w-full bg-red-600 text-white hover:bg-red-700"
      >
        <Camera size={17} />
        {busy ? "Starting camera…" : active ? "Stop camera" : "Enable camera"}
      </Button>
      <p className="mt-4 text-xs leading-5 text-muted-foreground">
        Camera access requires HTTPS or localhost. Scan only CineSeat tickets.
        The camera stops after a successful scan.
      </p>
    </div>
  );
}
