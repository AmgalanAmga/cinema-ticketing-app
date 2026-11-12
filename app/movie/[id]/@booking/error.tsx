"use client";
import { MovieSectionError } from "@/components/movie-section-error";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <MovieSectionError
      title="Booking is temporarily unavailable."
      description="We couldn’t load the booking section. Please try again."
      reset={reset}
    />
  );
}
