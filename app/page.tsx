import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play, Star, Sparkles, Armchair } from "lucide-react";
import { getMovies, GENRES } from "@/lib/tmdb";
import {
  assignHalls,
  watchDays,
  getShowtimesForMovie,
  isSlotInPast,
  dateLabel,
} from "@/lib/schedule";
import { MovieBrowser } from "@/components/movie-browser";
import { Button } from "@/components/ui/button";
export const dynamic = "force-dynamic";
export default async function Home() {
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
      {hero && (
        <section className="relative isolate min-h-[560px] overflow-hidden bg-zinc-950 text-white md:min-h-[640px]">
          {hero.backdrop_path && (
            <Image
              src={`https://image.tmdb.org/t/p/original${hero.backdrop_path}`}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-top opacity-65"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
          <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-20 sm:px-8 md:pt-28">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[.2em]">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
              The spotlight · Now in cinemas
            </p>
            <h1 className="max-w-2xl text-5xl font-black leading-[1.05] tracking-tighter sm:text-7xl">
              {hero.title}
            </h1>
            <div className="mt-5 flex items-center gap-3 text-sm text-zinc-300">
              <Star size={15} className="fill-amber-400 text-amber-400" />
              <span className="font-semibold text-white">
                {hero.vote_average.toFixed(1)}
              </span>
              <span className="text-zinc-600">|</span>
              <span>
                {hero.genre_ids
                  .slice(0, 3)
                  .map((id) => GENRES[id])
                  .join(" · ")}
              </span>
            </div>
            <p className="mt-5 line-clamp-3 max-w-lg text-sm leading-7 text-zinc-300">
              {hero.overview}
            </p>
            <div className="mt-8 flex gap-3">
              <Button
                asChild
                size="lg"
                className="h-12 bg-red-600 px-7 text-white hover:bg-red-700"
              >
                <Link href={`/movie/${hero.id}`}>
                  <Armchair size={18} /> Get tickets <ArrowRight size={16} />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white"
              >
                <Link href={`/movie/${hero.id}`}>
                  <Play size={16} /> Explore movie
                </Link>
              </Button>
            </div>
            <div className="mt-10 flex items-center gap-2 text-xs text-zinc-400">
              <Sparkles size={14} className="text-amber-400" />
              Big stories deserve a bigger screen.
            </div>
          </div>
          <div className="absolute bottom-6 right-8 hidden items-center gap-3 text-[10px] uppercase tracking-widest text-white/50 md:flex">
            <span className="h-px w-10 bg-red-500" />
            Your seat. Your story.
          </div>
        </section>
      )}
      <MovieBrowser items={items} />
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-amber-500/15 bg-amber-500/5 p-8">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-amber-500">
              A little extra comfort
            </p>
            <h2 className="text-2xl font-semibold">Make your night golden.</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Discover VIP seats in every hall. The best seat is the one you
              choose.
            </p>
          </div>
          <span className="text-3xl font-bold text-amber-500">
            $14{" "}
            <span className="text-xs font-normal text-muted-foreground">
              / VIP seat
            </span>
          </span>
        </div>
      </section>
    </>
  );
}
