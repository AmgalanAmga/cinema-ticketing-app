import { FeaturedMovie } from "./_components/FeaturedMovie";
import { MovieBrowser } from "./_components/MovieBrowser";

import { getHomeMovies } from "./_lib/home-movies";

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
