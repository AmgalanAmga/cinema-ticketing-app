import "server-only";
import { cache } from "react";
import { assignHalls } from "@/lib";
import { getMovies } from "@/lib/server";
import { notFound } from "next/navigation";

export const getBookableMovie = cache(async (id: string) => {
  if (!/^\d+$/.test(id) || !Number.isSafeInteger(Number(id))) notFound();

  const movies = await getMovies();
  const movie = movies.find((movie) => movie.id === Number(id));

  if (!movie) notFound();

  return { movie, movies, hall: assignHalls(movies)[movie.id] };
});
