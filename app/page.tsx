import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Star, Armchair } from "lucide-react";
import { getMovies, GENRES } from "@/lib/tmdb";
import { assignHalls, watchDays, getShowtimesForMovie, isSlotInPast, dateLabel } from "@/lib/schedule";
import { MovieBrowser } from "@/components/movies/MovieBrowser";
import { Button } from "@/components/ui/button";
export const dynamic = "force-dynamic";
const Home = async () => {
  const movies = await getMovies();
  const hero = movies[0];
  const halls = assignHalls(movies);
  const days = watchDays();
  const items = movies.map((movie) => {
    const next = days.flatMap((date) => getShowtimesForMovie(movie.id, halls[movie.id], date, movies)).find((s) => !isSlotInPast(s.date, s.time));
    return {
      movie,
      hall: halls[movie.id],
      genre: movie.genre_ids
        .map((id) => GENRES[id])
        .filter(Boolean)
        .slice(0, 2)
        .join(" · "),
      nextSlot: next ? `${next.date === days[0] ? "Today" : dateLabel(next.date)} · ${next.time}` : "More screenings soon",
    };
  });
  return (
    <>
      {hero && (
        <section className="relative isolate mx-auto mt-3 max-w-7xl overflow-hidden bg-[#191616] text-white sm:mt-6 sm:w-[calc(100%-3rem)] sm:rounded-3xl">
          {hero.backdrop_path && (
            <Image
              src={`https://image.tmdb.org/t/p/original${hero.backdrop_path}`}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-top opacity-90"
            />
          )}
          <div className="absolute inset-0 bg-linear-to-r from-[#101010] via-[#191616]/70 to-transparent" />
          <div className="absolute inset-0 bg-linear-to-t from-[#101010]/95 via-transparent to-transparent" />
          <div className="relative flex min-h-[26rem] justify-end max-w-3xl flex-col items-start px-6 py-12 sm:px-12 md:min-h-[31rem] md:py-16 lg:px-16">
            <p className="mb-6 inline-flex items-center gap-2 text-stone-100 text-[10px] font-semibold uppercase tracking-[.2em]">
              <span className="h-0.5 w-8 bg-[#a53434]" />
              Featured screening
            </p>
            <h1 className="max-w-2xl text-5xl font-black leading-[0.98] tracking-[-.055em] sm:text-7xl">{hero.title}</h1>
            <div className="mt-5 flex items-center gap-3 text-sm text-zinc-300">
              <Star size={15} className="fill-current text-stone-200" />
              <span className="font-semibold text-white">{hero.vote_average.toFixed(1)}</span>
              <span className="text-zinc-600">|</span>
              <span>
                {hero.genre_ids
                  .slice(0, 3)
                  .map((id) => GENRES[id])
                  .join(" · ")}
              </span>
            </div>
            <p className="mt-5 line-clamp-3 max-w-lg text-sm leading-7 text-zinc-300">{hero.overview}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 bg-[#852828] px-6 text-white hover:bg-[#6d2020]">
                <Link href={`/movie/${hero.id}`}>
                  <Armchair size={18} /> Get tickets <ArrowRight size={16} />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white">
                <Link href="#now-showing">
                  <CalendarDays size={16} /> Browse lineup
                </Link>
              </Button>
            </div>
          </div>
        </section>
      )}
      <MovieBrowser items={items} />

    </>
  );
};

export default Home;
