import { MovieDetails } from "./_components";
import { getBookableMovie, getMovie } from "./_libs";

export const dynamic = "force-dynamic";

const MoviePage = async ({ params }: PageProps<"/movie/[id]">) => {
  const { id } = await params;

  const catalogMovie = await getBookableMovie(id);
  const movie = await getMovie(catalogMovie.id);

  return <MovieDetails movie={movie} hall={catalogMovie.hall} />;
};

export default MoviePage;
