"use client";

import { MovieSectionError } from "./_components";

type ErrorType = {
  reset: () => void;
  error: Error & { digest?: string };
};

const Error = ({ reset }: ErrorType) => {
  return (
    <MovieSectionError
      reset={reset}
      title="Movie details are temporarily unavailable."
      description="We couldn’t load the movie details. You can still choose your showtime below if booking is available."
    />
  );
};

export default Error;
