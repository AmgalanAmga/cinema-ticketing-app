import type { ReactNode } from "react";

// children is the movie-details slot; @booking supplies the booking slot.
// Keep data fetching in the pages so each slot can load and fail independently.
export default function MovieLayout({
  children,
  booking,
}: {
  children: ReactNode;
  booking: ReactNode;
}) {
  return (
    <div className="pb-20 lg:pb-0">
      {children}
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">{booking}</div>
    </div>
  );
}
