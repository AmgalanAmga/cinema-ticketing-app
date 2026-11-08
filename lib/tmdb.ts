import "server-only";
import { cache } from "react";
import type { Movie, MovieDetail } from "./types";
async function request<T>(path: string): Promise<T> {
  if (!process.env.TMDB_API_KEY)
    throw new Error(
      "Add TMDB_API_KEY to .env.local to load the movie catalog.",
    );
  const response = await fetch(
    `https://api.themoviedb.org/3${path}${path.includes("?") ? "&" : "?"}api_key=${process.env.TMDB_API_KEY}`,
    { next: { revalidate: 3600 }, signal: AbortSignal.timeout(15000) },
  );
  if (!response.ok)
    throw new Error(
      "The movie catalog is temporarily unavailable. Please try again.",
    );
  return response.json();
}
export const getMovies = cache(
  async () =>
    (
      await request<{ results: Movie[] }>(
        "/movie/now_playing?language=en-US&page=1",
      )
    ).results,
);
export const getMovie = cache((id: number) =>
  request<MovieDetail>(`/movie/${id}?append_to_response=videos,credits`),
);
export const imageUrl = (path: string | null, size = "w500") =>
  path ? `https://image.tmdb.org/t/p/${size}${path}` : null;
export const GENRES: Record<number, string> = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Sci-Fi",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War",
  37: "Western",
};
