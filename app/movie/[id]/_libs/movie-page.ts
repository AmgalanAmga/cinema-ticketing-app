import "server-only";
import { cache } from "react";
import { getMovieSlot } from "@/lib";
import { getMovies } from "@/lib/tmdb";
import { notFound } from "next/navigation";

export const getBookableMovie = cache(async (id: string) => {
  const movies = await getMovies();
  const index = movies.findIndex((movie) => movie.id === Number(id));

  if (index === -1) notFound();

  return { movie: movies[index], ...getMovieSlot(index) };
});
