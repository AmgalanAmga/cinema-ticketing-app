import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock3, Star } from "lucide-react";
import { getMovies, getMovie } from "@/lib/tmdb";
import {
  assignHalls,
  watchDays,
  getShowtimesForMovie,
  isSlotInPast,
  TIMEZONE,
} from "@/lib/schedule";
import { HallBadge } from "@/components/hall-badge";
import { Trailer } from "@/components/trailer";
import { BookingPanel } from "@/components/booking-panel";
export const dynamic = "force-dynamic";
export default async function MoviePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();
  const movies = await getMovies();
  if (!movies.some((m) => m.id === Number(id))) notFound();
  const movie = await getMovie(Number(id));
  const hall = assignHalls(movies)[movie.id];
  const days = watchDays();
  const schedule = Object.fromEntries(
    days.map((date) => [
      date,
      getShowtimesForMovie(movie.id, hall, date, movies).map((s) => ({
        ...s,
        started: isSlotInPast(date, s.time),
      })),
    ]),
  );
  const video = movie.videos.results.find(
    (v) => v.site === "YouTube" && v.type === "Trailer",
  );
  return (
    <div className="pb-20 lg:pb-0">
      <section className="relative overflow-hidden bg-zinc-950 text-white">
        {movie.backdrop_path && (
          <Image
            src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
            alt=""
            fill
            sizes="100vw"
            priority
            className="object-cover opacity-25"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-5 py-10 sm:px-8">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-xs text-zinc-400 hover:text-white"
          >
            <ArrowLeft size={15} /> Back to movies
          </Link>
          <div className="flex items-end gap-6 sm:gap-10">
            {movie.poster_path && (
              <div className="relative hidden aspect-[2/3] w-44 shrink-0 overflow-hidden rounded-xl shadow-2xl sm:block">
                <Image
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={`${movie.title} poster`}
                  fill
                  sizes="176px"
                  className="object-cover"
                />
              </div>
            )}
            <div className="max-w-2xl py-3">
              <HallBadge hall={hall} />
              <h1 className="mt-4 text-4xl font-black tracking-tight md:text-6xl">
                {movie.title}
              </h1>
              <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-zinc-300">
                <Star size={14} className="fill-amber-400 text-amber-400" />
                {movie.vote_average.toFixed(1)}
                <span className="text-zinc-600">|</span>
                <Clock3 size={14} />
                {movie.runtime} min<span className="text-zinc-600">|</span>
                {movie.genres.map((g) => g.name).join(" · ")}
              </div>
              <p className="mt-5 text-sm leading-7 text-zinc-300">
                {movie.overview}
              </p>
              <p className="my-5 text-xs leading-6 text-zinc-400">
                <span className="font-semibold text-zinc-200">Starring </span>
                {movie.credits.cast
                  .slice(0, 5)
                  .map((c) => c.name)
                  .join(" · ")}
              </p>
              {video && <Trailer videoKey={video.key} title={movie.title} />}
            </div>
          </div>
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <BookingPanel
          movieId={movie.id}
          title={movie.title}
          hall={hall}
          days={days}
          schedule={schedule}
          timezone={TIMEZONE}
        />
      </div>
    </div>
  );
}
