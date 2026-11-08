"use client";
import dynamic from "next/dynamic";
const Scanner = dynamic(() => import("./qr-scanner").then((m) => m.QrScanner), {
  ssr: false,
  loading: () => <div className="h-80 animate-pulse rounded-xl bg-muted" />,
});
export function ScannerLoader() {
  return <Scanner />;
}
