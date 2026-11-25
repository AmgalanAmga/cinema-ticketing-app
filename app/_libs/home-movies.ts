import { getMovieSlot } from "@/lib";
import { GENRES } from "@/constants";
import { getMovies } from "@/lib/tmdb";

export const getHomeMovies = async () => {
  const movies = await getMovies();
  const hero = movies[0];
  const genreName = (id: number) => GENRES[id];

  const makeMovieCard = (movie: Movie, index: number) => {
    const { hall, time } = getMovieSlot(index);

    return {
      movie,
      hall,
      genre: movie.genre_ids.map(genreName).join(" · "),
      nextSlot: `Daily · ${time}`,
    };
  };

  const items = movies.map(makeMovieCard);

  return { hero, items };
};
