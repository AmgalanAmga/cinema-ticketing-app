import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Html5Qrcode } from "html5-qrcode";
import { isTicketId } from "@/lib/ticket-id";
const isTicketDetailsPath = (pathname: string) => {
  const parts = pathname.split("/");
  return parts.length === 4 && parts[1] === "ticket" && isTicketId(parts[2]) && parts[3] === "details";
};

export const useQrScanner = () => {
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
  const start = async () => {
    setError("");
    setBusy(true);
    if (!window.isSecureContext) {
      setError("Camera access requires HTTPS or localhost. Open the secure app URL on your phone.");
      setBusy(false);
      return;
    }
    try {
      const cameras = await Html5Qrcode.getCameras();
      if (!cameras.length) throw new Error("No camera found. Open this page on a device with a camera.");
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
            const configured = new URL(process.env.NEXT_PUBLIC_APP_URL || window.location.origin);
            if (
              ![configured.origin, window.location.origin].includes(url.origin) ||
              url.username ||
              url.password ||
              !isTicketDetailsPath(url.pathname) ||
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
            setError("This is not a CineSeat ticket QR. Please scan a ticket from this app.");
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
      const message = String(error).toLowerCase();
      const permissionDenied = ["permission", "notallowed", "denied"].some((word) => message.includes(word));
      if (permissionDenied) {
        setError("Camera permission denied. Allow camera access in your browser settings and try again.");
      } else if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Unable to start the camera. Check permissions and try again.");
      }
    } finally {
      if (mounted.current) setBusy(false);
    }
  };
  const stop = async () => {
    setBusy(true);
    try {
      if (scanner.current?.isScanning) await scanner.current.stop();
      setActive(false);
    } catch {
      setError("Could not stop the camera. Refresh this page.");
    } finally {
      setBusy(false);
    }
  };
  return { active, busy, error, start, stop };
};
