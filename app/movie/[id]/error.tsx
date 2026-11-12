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
      title="Movie details are temporarily unavailable."
      description="We couldn’t load the movie details. You can still choose your showtime below if booking is available."
      reset={reset}
    />
  );
}
