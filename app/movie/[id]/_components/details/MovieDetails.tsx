import Link from "next/link";
import Image from "next/image";
import { Trailer } from "./Trailer";
import { HallBadge } from "@/components/halls/HallBadge";
import { ArrowLeft, Clock3, Star } from "lucide-react";

type MovieDetailsType = {
  hall: HallId;
  movie: MovieDetail;
};

export const MovieDetails = ({ movie, hall }: MovieDetailsType) => {
  const trailer = movie.videos.results.find((video) => video.site === "YouTube" && video.type === "Trailer");
  const castNames = movie.credits.cast.slice(0, 5).map((person) => person.name);

  return (
    <section className="relative overflow-hidden bg-zinc-950 text-white">
      {movie.backdrop_path && (
        <Image src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`} alt="" fill sizes="100vw" priority className="object-cover opacity-25" />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <Link href="/" className="mb-8 inline-flex items-center gap-2 text-xs text-zinc-400 hover:text-white">
          <ArrowLeft size={15} /> Back to movies
        </Link>

        <div className="flex items-end gap-6 sm:gap-10">
          {movie.poster_path && (
            <div className="relative hidden aspect-2/3 w-44 shrink-0 overflow-hidden rounded-xl shadow-2xl sm:block">
              <Image src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={`${movie.title} poster`} fill sizes="176px" className="object-cover" />
            </div>
          )}

          <div className="max-w-2xl py-3">
            <HallBadge hall={hall} />
            <h1 className="mt-4 text-4xl font-black tracking-tight md:text-6xl">{movie.title}</h1>

            <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-zinc-300">
              <Star size={14} className="fill-current text-stone-200" />
              {movie.vote_average.toFixed(1)}
              <span className="text-zinc-600">|</span>
              <Clock3 size={14} />
              {movie.runtime} min<span className="text-zinc-600">|</span>
              {movie.genres.map((g) => g.name).join(" · ")}
            </div>

            <p className="mt-5 text-sm leading-7 text-zinc-300">{movie.overview}</p>
            {castNames.length > 0 && (
              <p className="mt-4 text-xs leading-5">
                <span className="font-semibold text-zinc-200">Starring </span>
                <span className="text-zinc-400">{castNames.join(" · ")}</span>
              </p>
            )}
            {trailer && (
              <div className="mt-5">
                <Trailer videoKey={trailer.key} title={movie.title} />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
