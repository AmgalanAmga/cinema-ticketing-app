import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getCameraError, getTicketPath } from "../_libs";

type CameraStatus = "idle" | "starting" | "scanning" | "stopping" | "failed";

export const useQrScanner = () => {
  const router = useRouter();
  const [status, setStatus] = useState<CameraStatus>("idle");
  const [error, setError] = useState("");

  const enabled = status === "starting" || status === "scanning";

  const start = () => {
    setError("");
    setStatus("starting");
  };

  const stop = () => {
    setStatus("stopping");
  };

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;

    const onScan = (text: string) => {
      if (cancelled) return;
      const path = getTicketPath(text);
      if (!path) {
        setError("This is not a CineSeat ticket QR. Please scan a ticket from this app.");
        return;
      }
      cancelled = true;
      stop();
      router.push(path);
    };

    const openCamera = async () => {
      if (!window.isSecureContext) throw new Error("Camera access requires HTTPS or localhost.");
      const { Html5Qrcode } = await import("html5-qrcode");
      if (cancelled) return;
      const reader = new Html5Qrcode("qr-reader");
      await reader.start({ facingMode: "environment" }, { fps: 10, qrbox: { width: 230, height: 230 } }, onScan, undefined);
      if (!cancelled) setStatus("scanning");
      return reader;
    };

    const onCameraError = (cause: unknown) => {
      if (cancelled) return;
      setError(getCameraError(cause));
      setStatus("idle");
    };
    const camera = openCamera().catch(onCameraError);

    // Permission can arrive after the user leaves. Wait for startup before stopping.
    const closeCamera = async () => {
      const reader = await camera;
      if (!reader) return;
      try {
        if (reader.isScanning) await reader.stop();
        setStatus("idle");
      } catch {
        setError("Could not stop the camera. Refresh this page.");
        setStatus("failed");
      }
    };
    return () => {
      cancelled = true;
      void closeCamera();
    };
  }, [enabled, router]);

  return { status, error, start, stop };
};
