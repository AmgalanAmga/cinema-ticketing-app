import { getHomeMovies } from "./_libs";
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
