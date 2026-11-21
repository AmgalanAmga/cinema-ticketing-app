import { getMovie } from "@/lib/server";
import { getBookableMovie } from "./_lib";
import { MovieDetails } from "./_components";

export const dynamic = "force-dynamic";

type MoviePageType = { params: Promise<{ id: string }> };

const MoviePage = async ({ params }: MoviePageType) => {
  const { id } = await params;

  const { movie: catalogMovie, hall } = await getBookableMovie(id);
  const movie = await getMovie(catalogMovie.id);

  return <MovieDetails movie={movie} hall={hall} />;
};

export default MoviePage;
