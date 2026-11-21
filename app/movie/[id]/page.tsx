import { getBookableMovie, getMovie } from "./_libs";
import { MovieDetails } from "./_components";

export const dynamic = "force-dynamic";

const MoviePage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;

  const { movie: catalogMovie, hall } = await getBookableMovie(id);
  const movie = await getMovie(catalogMovie.id);

  return <MovieDetails movie={movie} hall={hall} />;
};

export default MoviePage;
