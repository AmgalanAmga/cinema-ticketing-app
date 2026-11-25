import { getBookableMovie } from "../_libs";
import { getWeeklyShowtimes } from "./_libs/weekly-showtimes";
import { BookingPanel } from "./_components";

export const dynamic = "force-dynamic";

const BookingPage = async ({ params }: PageProps<"/movie/[id]">) => {
  const { id } = await params;

  const { movie, movies, hall } = await getBookableMovie(id);
  const { days, schedule } = getWeeklyShowtimes(movie.id, movies);

  return <BookingPanel key={movie.id} movieId={movie.id} title={movie.title} hall={hall} days={days} schedule={schedule} />;
};

export default BookingPage;
