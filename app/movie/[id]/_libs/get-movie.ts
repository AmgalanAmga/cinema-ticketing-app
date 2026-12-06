import { cache } from "react";
import { requestMovieData } from "@/lib/tmdb";

export const getMovie = cache((id: number) =>
  requestMovieData<MovieDetail>(`/movie/${id}`),
);
