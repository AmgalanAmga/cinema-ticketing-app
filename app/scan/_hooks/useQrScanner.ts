import { useZxing } from "react-zxing";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { getCameraError, getTicketPath } from "../_libs";

export const useQrScanner = () => {
  const router = useRouter();
  const [active, setActive] = useState(false);
  const [error, setError] = useState("");
  const handled = useRef(false);

  const { ref } = useZxing({
    paused: !active,
    formats: ["qr_code"],
    onDecodeResult(result) {
      if (handled.current) return;
      const path = getTicketPath(result.rawValue);
      if (!path) {
        setError("This is not a Framehouse ticket QR. Please scan a ticket from this app.");
        return;
      }
      handled.current = true;
      setActive(false);
      router.push(path);
    },
    onError(cause) {
      setError(getCameraError(cause));
      setActive(false);
    },
  });

  const start = () => {
    if (!window.isSecureContext) {
      setError("Camera access requires HTTPS or localhost.");
      return;
    }
    handled.current = false;
    setError("");
    setActive(true);
  };

  const stop = () => {
    handled.current = true;
    setActive(false);
  };

  return { ref, active, error, start, stop };
};
