import { MovieDetails } from "./_components/MovieDetails";
import { getMovie } from "@/lib/tmdb";
import { getBookableMovie } from "./_lib/movie-page";
export const dynamic = "force-dynamic";
type MoviePageType = { params: Promise<{ id: string }> };

const MoviePage = async ({ params }: MoviePageType) => {
  const { id } = await params;
  const { movie: catalogMovie, hall } = await getBookableMovie(id);
  const movie = await getMovie(catalogMovie.id);
  return <MovieDetails movie={movie} hall={hall} />;
};

export default MoviePage;
