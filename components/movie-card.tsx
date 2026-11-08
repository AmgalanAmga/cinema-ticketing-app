import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Star, Clock3, Film } from "lucide-react";
import { HallBadge } from "./hall-badge";
import type { HallId, Movie } from "@/lib/types";
export function MovieCard({
  movie,
  hall,
  genre,
  nextSlot,
}: {
  movie: Movie;
  hall: HallId;
  genre: string;
  nextSlot: string;
}) {
  return (
    <Link
      href={`/movie/${movie.id}`}
      className="group block rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-red-500"
    >
      <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-muted shadow-xl">
        {movie.poster_path ? (
          <Image
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={`${movie.title} poster`}
            fill
            sizes="(max-width:640px) 45vw,(max-width:1024px) 30vw,220px"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <Film className="m-auto mt-20" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
        <div className="absolute left-3 top-3">
          <HallBadge hall={hall} />
        </div>
        <span className="absolute bottom-3 left-3 flex items-center gap-1 rounded-md bg-black/50 px-2 py-1 text-xs text-white">
          <Star size={12} className="fill-amber-400 text-amber-400" />
          {movie.vote_average.toFixed(1)}
        </span>
        <span className="absolute bottom-3 right-3 rounded-full bg-red-600 p-2 text-white opacity-0 transition group-hover:opacity-100">
          <ArrowUpRight size={18} />
        </span>
      </div>
      <p className="mt-4 truncate text-base font-semibold group-hover:text-red-500">
        {movie.title}
      </p>
      <p className="mt-1 text-xs text-muted-foreground">{genre}</p>
      <p className="mt-3 flex items-center gap-1.5 text-[11px] text-muted-foreground">
        <Clock3 size={12} />
        {nextSlot}
      </p>
    </Link>
  );
}
