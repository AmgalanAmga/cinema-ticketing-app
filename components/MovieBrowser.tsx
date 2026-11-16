"use client";
import { useState } from "react";
import { hallIds } from "@/lib/halls.config";
import { Search, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MovieCard } from "./MovieCard";
import type { HallId, Movie } from "@/lib/types";
type Item = { movie: Movie; hall: HallId; genre: string; nextSlot: string };
type MovieBrowserType = { items: Item[] };

export function MovieBrowser({ items }: MovieBrowserType) {
  const [search, setSearch] = useState("");
  const [hall, setHall] = useState("all");
  const filtered = items.filter(
    (i) =>
      i.movie.title.toLowerCase().includes(search.toLowerCase()) &&
      (hall === "all" || i.hall === hall),
  );
  return (
    <section
      id="now-showing"
      className="mx-auto max-w-7xl scroll-mt-24 px-5 py-12 sm:px-8"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[.25em] text-red-500">
            Your next great escape
          </p>
          <h2 className="text-3xl font-bold tracking-tight">
            Now showing
            <span className="ml-3 align-middle text-sm font-normal text-muted-foreground">
              {items.length} movies
            </span>
          </h2>
        </div>
        <div className="relative w-full sm:w-72">
          <Search
            className="absolute left-3 top-3 text-muted-foreground"
            size={17}
          />
          <Input
            aria-label="Search movies"
            placeholder="Find your next movie…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-11 rounded-full bg-muted/40 pl-10"
          />
        </div>
      </div>
      <div className="mb-8 flex items-center gap-2">
        <SlidersHorizontal size={16} className="mr-2 text-muted-foreground" />
        {["all", ...hallIds].map((h) => (
          <Button
            key={h}
            size="sm"
            variant={hall === h ? "default" : "outline"}
            onClick={() => setHall(h)}
            className={
              hall === h
                ? "rounded-full bg-red-600 text-white hover:bg-red-700"
                : "rounded-full"
            }
          >
            {h === "all" ? "All halls" : `Hall ${h}`}
          </Button>
        ))}
      </div>
      {filtered.length ? (
        <div className="grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 lg:grid-cols-5">
          {filtered.map((i) => (
            <MovieCard key={i.movie.id} {...i} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed py-20 text-center">
          <p className="text-lg font-semibold">No movies found</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Try a different title or hall.
          </p>
          <Button
            variant="link"
            onClick={() => {
              setHall("all");
              setSearch("");
            }}
          >
            Clear filters
          </Button>
        </div>
      )}
    </section>
  );
}
