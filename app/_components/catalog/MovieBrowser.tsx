"use client";

import { Search } from "lucide-react";
import { MovieResults } from "./MovieResults";
import { HallFilter } from "./HallFilter";
import { Input } from "@/components/ui/input";
import { useMovieFilters } from "../../_hooks/useMovieFilters";

export const MovieBrowser = ({ items }: { items: MovieListItem[] }) => {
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

      <MovieResults movies={filtered} onClear={clearFilters} />
    </section>
  );
};
