import { getHomeMovies } from "./_libs/home-movies";
import { MovieBrowser, FeaturedMovie } from "./_components";

export const dynamic = "force-dynamic";

const Home = async () => {
  const { hero, items } = await getHomeMovies();

  return (
    <>
      {hero && <FeaturedMovie hero={hero} />}
      <MovieBrowser items={items} />
    </>
  );
};

export default Home;
