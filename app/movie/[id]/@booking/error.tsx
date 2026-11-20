"use client";
import { MovieSectionError } from "@/components/movies/MovieSectionError";

type ErrorType = { error: Error & { digest?: string }; reset: () => void };

const Error = ({ reset }: ErrorType) => {
  return <MovieSectionError title="Booking is temporarily unavailable." description="We couldn’t load the booking section. Please try again." reset={reset} />;
};

export default Error;
