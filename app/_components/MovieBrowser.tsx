"use client";

import { useMovieFilters, type MovieListItem } from "../_hooks/useMovieFilters";
import { Search } from "lucide-react";
import { MovieCard } from "./MovieCard";
import { HallFilter } from "./HallFilter";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type MovieBrowserType = { items: MovieListItem[] };

export const MovieBrowser = ({ items }: MovieBrowserType) => {
  const { hall, setHall, search, filtered, handleSearchChange, clearFilters } = useMovieFilters(items);

  return (
    <section id="now-showing" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-12 sm:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl font-medium tracking-tight">
            Now showing
            <span className="ml-3 align-middle text-sm font-normal text-muted-foreground">
              {filtered.length} {filtered.length === 1 ? "movie" : "movies"}
            </span>
          </h2>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-3 text-muted-foreground" size={17} />
          <Input placeholder="Find your next movie…" value={search} onChange={handleSearchChange} className="h-11 rounded-full bg-muted/40 pl-10" />
        </div>
      </div>

      <HallFilter hall={hall} onChange={setHall} />

      {filtered.length ? (
        <div className="grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 lg:grid-cols-5">
          {filtered.map((i) => (
            <MovieCard key={i.movie.id} {...i} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed py-20 text-center">
          <p className="text-lg font-semibold">No movies found</p>
          <p className="mt-2 text-sm text-muted-foreground">Try a different title or hall.</p>
          <Button variant="link" onClick={clearFilters}>
            Clear filters
          </Button>
        </div>
      )}
    </section>
  );
};
