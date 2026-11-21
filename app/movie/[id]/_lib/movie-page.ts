import "server-only";
import { cache } from "react";
import { notFound } from "next/navigation";
import { getMovies } from "@/lib/tmdb";
import { assignHalls } from "@/lib/schedule";

// Both slots validate the URL. React cache shares this work within a request.
export const getBookableMovie = cache(async (id: string) => {
  if (!/^\d+$/.test(id) || !Number.isSafeInteger(Number(id))) notFound();
  const movies = await getMovies();
  const movie = movies.find((movie) => movie.id === Number(id));
  if (!movie) notFound();
  return { movie, movies, hall: assignHalls(movies)[movie.id] };
});
