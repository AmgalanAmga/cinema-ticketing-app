"use client";

import dynamic from "next/dynamic";

const Scanner = dynamic(() => import("./QrScanner").then((m) => m.QrScanner), {
  ssr: false,
  loading: () => <div className="h-80 animate-pulse rounded-xl bg-muted" />,
});

export const ScannerLoader = () => {
  return <Scanner />;
};
