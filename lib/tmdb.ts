import "server-only";
import { cache } from "react";
import { getMovieSlot } from "./schedule";

export const requestMovieData = async <T>(path: string): Promise<T> => {
  if (!process.env.TMDB_API_KEY) throw new Error("Add TMDB_API_KEY to .env.local to load the movie catalog.");

  const response = await fetch(`https://api.themoviedb.org/3${path}${path.includes("?") ? "&" : "?"}api_key=${process.env.TMDB_API_KEY}`, {
    next: { revalidate: 3600 },
    signal: AbortSignal.timeout(15000),
  });

  if (!response.ok) throw new Error("The movie catalog is temporarily unavailable. Please try again.");

  return response.json();
};

export const getMovies = cache(async () => {
  const { results } = await requestMovieData<{ results: Movie[] }>("/movie/now_playing?language=en-US&page=1");
  return results.slice(0, 20).map((movie, index) => ({ ...movie, ...getMovieSlot(index) }));
});
