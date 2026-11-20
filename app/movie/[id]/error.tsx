"use client";
import { MovieSectionError } from "@/components/movies/MovieSectionError";

type ErrorType = {
  error: Error & { digest?: string };
  reset: () => void;
};

const Error = ({
  reset,
}: ErrorType) => {
  return (
    <MovieSectionError
      title="Movie details are temporarily unavailable."
      description="We couldn’t load the movie details. You can still choose your showtime below if booking is available."
      reset={reset}
    />
  );
};

export default Error;
