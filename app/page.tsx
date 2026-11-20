import { FeaturedMovie } from "@/components/movies/FeaturedMovie";
import { getMovies, GENRES } from "@/lib/tmdb";
import { MovieBrowser } from "@/components/movies/MovieBrowser";
import {
  assignHalls,
  watchDays,
  getShowtimesForMovie,
  isSlotInPast,
  dateLabel,
} from "@/lib/schedule";

export const dynamic = "force-dynamic";

const Home = async () => {
  const movies = await getMovies();
  const hero = movies[0];
  const halls = assignHalls(movies);
  const days = watchDays();
  const items = movies.map((movie) => {
    const next = days
      .flatMap((date) =>
        getShowtimesForMovie(movie.id, halls[movie.id], date, movies),
      )
      .find((s) => !isSlotInPast(s.date, s.time));
    return {
      movie,
      hall: halls[movie.id],
      genre: movie.genre_ids
        .map((id) => GENRES[id])
        .filter(Boolean)
        .slice(0, 2)
        .join(" · "),
      nextSlot: next
        ? `${next.date === days[0] ? "Today" : dateLabel(next.date)} · ${next.time}`
        : "More screenings soon",
    };
  });
  return (
    <>
      {hero && <FeaturedMovie hero={hero} />}

      <MovieBrowser items={items} />
    </>
  );
};

export default Home;
