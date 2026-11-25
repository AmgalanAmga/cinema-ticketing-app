import { watchDays } from "@/lib/schedule";
import { getBookableMovie, getMovie } from "./_libs";
import { BookingPanel, MovieDetails } from "./_components";

export const dynamic = "force-dynamic";

const MoviePage = async ({ params }: PageProps<"/movie/[id]">) => {
  const { id } = await params;

  const catalogMovie = await getBookableMovie(id);
  const movie = await getMovie(catalogMovie.id);

  const now = new Date();

  return (
    <div className="pb-20 lg:pb-0">
      <MovieDetails movie={movie} hall={catalogMovie.hall} />
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <BookingPanel
          key={catalogMovie.id}
          movieId={catalogMovie.id}
          title={catalogMovie.title}
          hall={catalogMovie.hall}
          dailyTime={catalogMovie.time}
          days={watchDays(now)}
          initialNow={now.getTime()}
        />
      </div>
    </div>
  );
};

export default MoviePage;
