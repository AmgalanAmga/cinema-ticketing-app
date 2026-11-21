import { dateLabel } from "@/utils";
import { GENRES } from "@/constants";
import { getMovies } from "@/lib/tmdb";
import { getWeeklySchedule } from "@/lib";

export const getHomeMovies = async () => {
  const movies = await getMovies();
  const hero = movies[0];
  const { days, halls, screenings } = getWeeklySchedule(movies);
  
  const genreName = (id: number) => GENRES[id];

  const makeMovieCard = (movie: Movie) => {
    const upcoming = (slot: (typeof screenings)[number]) => slot.movieId === movie.id && !slot.started;
    const next = screenings.find(upcoming);
    const day = next && (next.date === days[0] ? "Today" : dateLabel(next.date));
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
