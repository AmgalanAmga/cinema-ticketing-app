import { GENRES } from "@/constants";
import { getMovies } from "@/lib/tmdb";

export const getHomeMovies = async () => {
  const movies = await getMovies();
  const hero = movies[0];
  const genreName = (id: number) => GENRES[id];

  const items = movies.map((movie) => ({
    movie,
    hall: movie.hall,
    nextSlot: `Daily · ${movie.time}`,
    genre: movie.genre_ids.map(genreName).join(" · "),
  }));

  return { hero, items };
};
