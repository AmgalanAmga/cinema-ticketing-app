import { cache } from "react";
import { getMovieSlot } from "./schedule";

export const requestMovieData = async <T>(path: string): Promise<T> => {
  const apiKey = process.env.TMDB_API_KEY;
  if (!apiKey) throw new Error("Add TMDB_API_KEY to .env.local to load the movie catalog.");

  const url = new URL(`https://api.themoviedb.org/3${path}`);
  url.searchParams.set("api_key", apiKey);

  try {
    const response = await fetch(url, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(15000),
    });

    if (!response.ok) throw new Error(`TMDB returned HTTP ${response.status}.`);

    return await response.json();
  } catch (cause) {
    throw new Error("The movie catalog is temporarily unavailable. Please try again.", { cause });
  }
};

export const getMovies = cache(async () => {
  const { results } = await requestMovieData<{ results: Movie[] }>("/movie/now_playing?language=en-US&page=1");

  return results.slice(0, 20).map((movie, index) => ({ ...movie, ...getMovieSlot(index) }));
});
