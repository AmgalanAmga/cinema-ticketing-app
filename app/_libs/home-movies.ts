import { getMovies } from "@/lib/server";
import { GENRES } from "@/constants";
import { assignHalls, watchDays, getShowtimesForMovie, isSlotInPast } from "@/lib";
import { dateLabel } from "@/utils";

const nextShowtimeLabel = (movie: Movie, hall: HallId, days: string[], movies: Movie[]) => {
  for (const date of days) {
    for (const slot of getShowtimesForMovie(movie.id, hall, date, movies)) {
      if (isSlotInPast(date, slot.time)) continue;
      const day = date === days[0] ? "Today" : dateLabel(date);
      return day + " · " + slot.time;
    }
  }
  return "More screenings soon";
};

export const getHomeMovies = async () => {
  const movies = await getMovies();
  const hero = movies[0];
  const halls = assignHalls(movies);
  const days = watchDays();

  const genreName = (id: number) => GENRES[id];

  const makeMovieCard = (movie: Movie) => ({
    movie,
    hall: halls[movie.id],
    genre: movie.genre_ids.map(genreName).filter(Boolean).slice(0, 2).join(" · "),
    nextSlot: nextShowtimeLabel(movie, halls[movie.id], days, movies),
  });

  const items = movies.map(makeMovieCard);

  return { hero, items };
};
