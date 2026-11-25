import "server-only";
import { cache } from "react";
import { getMovies } from "@/lib/tmdb";
import { notFound } from "next/navigation";

export const getBookableMovie = cache(async (id: string) => {
  const movies = await getMovies();
  const movie = movies.find((movie) => movie.id === Number(id));

  if (!movie) notFound();

  return movie;
});
