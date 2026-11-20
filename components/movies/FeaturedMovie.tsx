import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, CalendarDays, Star, Armchair } from "lucide-react";
import { GENRES } from "@/lib/tmdb";
type FeaturedMovieType = {
  hero: Movie;
};

export const FeaturedMovie = ({ hero }: FeaturedMovieType) => (
  <section className="relative isolate mx-auto mt-3 max-w-7xl overflow-hidden bg-neutral-900 text-white sm:mt-6 sm:w-11/12 sm:rounded-3xl">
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
    <div className="absolute inset-0 bg-linear-to-r from-neutral-950 via-neutral-900/70 to-transparent" />
    <div className="absolute inset-0 bg-linear-to-t from-neutral-950/95 via-transparent to-transparent" />
    <div className="relative flex min-h-104 justify-end max-w-3xl flex-col items-start px-6 py-12 sm:px-12 md:min-h-124 md:py-16 lg:px-16">
      <p className="mb-6 inline-flex items-center gap-2 text-stone-100 text-xs font-semibold uppercase tracking-widest">
        <span className="h-0.5 w-8 bg-red-800" />
        Featured screening
      </p>
      <h1 className="max-w-2xl text-5xl font-black leading-none tracking-tighter sm:text-7xl">
        {hero.title}
      </h1>
      <div className="mt-5 flex items-center gap-3 text-sm text-zinc-300">
        <Star size={15} className="fill-current text-stone-200" />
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
      <div className="mt-8 flex flex-wrap gap-3">
        <Button
          asChild
          size="lg"
          className="h-12 bg-red-900 px-6 text-white hover:bg-red-950"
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
          <Link href="#now-showing">
            <CalendarDays size={16} /> Browse lineup
          </Link>
        </Button>
      </div>
    </div>
  </section>
);
