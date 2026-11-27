import Link from "next/link";
import Image from "next/image";
import { HallBadge } from "../../../components/halls/HallBadge";
import { ArrowUpRight, Star, Clock3, Film } from "lucide-react";

type MovieCardType = {
  movie: Movie;
  hall: HallId;
  genre: string;
  nextSlot: string;
};

export const MovieCard = ({ movie, hall, genre, nextSlot }: MovieCardType) => {
  return (
    <Link
      href={`/movie/${movie.id}`}
      className="group flex min-w-0 flex-col overflow-hidden rounded-xl border bg-card pb-4 shadow-sm transition hover:border-primary/60 hover:shadow-lg outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div className="relative aspect-2/3 overflow-hidden bg-muted">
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
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-black/20" />
        <div className="absolute left-3 top-3">
          <HallBadge hall={hall} />
        </div>

        <span className="absolute bottom-3 left-3 flex items-center gap-1 rounded-md bg-black/50 px-2 py-1 text-xs text-white">
          <Star size={12} className="fill-current text-stone-200" />
          {movie.vote_average.toFixed(1)}
        </span>

        <span className="absolute bottom-3 right-3 rounded-full bg-primary p-2 text-primary-foreground opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
          <ArrowUpRight size={18} />
        </span>
      </div>

      <p className="mx-3 mt-3 leading-snug text-base font-semibold group-hover:text-primary dark:group-hover:text-stone-200">{movie.title}</p>
      <p className="mx-3 mb-3 mt-1 text-xs text-muted-foreground">{genre}</p>
      <p className="mx-3 mt-auto flex border-t border-dashed pt-3 items-center gap-1.5 text-xs text-muted-foreground">
        <Clock3 size={14} className="shrink-0 text-primary dark:text-stone-200" />
        {nextSlot}
      </p>
    </Link>
  );
};
