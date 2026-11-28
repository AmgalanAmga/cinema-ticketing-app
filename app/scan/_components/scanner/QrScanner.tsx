"use client";

import dynamic from "next/dynamic";

export const QrScanner = dynamic(
  () => import("./TicketCamera").then(({ TicketCamera }) => TicketCamera),
  { ssr: false },
);
