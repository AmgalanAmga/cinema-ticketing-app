import { Button } from "@/components/ui/button";
import { MovieCard } from "./MovieCard";

export const MovieResults = ({
  movies,
  onClear,
}: {
  movies: MovieListItem[];
  onClear: () => void;
}) =>
  movies.length ? (
    <div className="grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 lg:grid-cols-5">
      {movies.map((item) => (
        <MovieCard key={item.movie.id} {...item} />
      ))}
    </div>
  ) : (
    <div className="rounded-2xl border border-dashed py-20 text-center">
      <p className="text-lg font-semibold">No movies found</p>
      <p className="mt-2 text-sm text-muted-foreground">
        Try a different title or hall.
      </p>
      <Button variant="link" onClick={onClear}>
        Clear filters
      </Button>
    </div>
  );
