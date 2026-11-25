import { getSchedule } from "@/lib";
import { GENRES } from "@/constants";
import { getMovies } from "@/lib/tmdb";

export const getHomeMovies = async () => {
  const movies = await getMovies();
  const hero = movies[0];
  const { days, halls, screenings } = getSchedule(movies, 2);

  const genreName = (id: number) => GENRES[id];

  const makeMovieCard = (movie: Movie) => {
    const upcoming = (slot: Screening) => slot.movieId === movie.id && !slot.started;
    const next = screenings.find(upcoming);

    const day = next?.date === days[0] ? "Today" : "Tomorrow";

    return {
      movie,
      hall: halls[movie.id],
      genre: movie.genre_ids.map(genreName).join(" · "),
      nextSlot: next ? day + " · " + next.time : "More screenings soon",
    };
  };

  const items = movies.map(makeMovieCard);

  return { hero, items };
};
