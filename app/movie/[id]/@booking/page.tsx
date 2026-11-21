import { TIMEZONE } from "@/constants";
import { getBookableMovie } from "../_libs";
import { getWeeklyShowtimes } from "./_libs";
import { BookingPanel } from "./_components";

export const dynamic = "force-dynamic";

const BookingPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;

  const { movie, movies, hall } = await getBookableMovie(id);
  const { days, schedule } = getWeeklyShowtimes(movie.id, hall, movies);

  return <BookingPanel key={movie.id} movieId={movie.id} title={movie.title} hall={hall} days={days} schedule={schedule} timezone={TIMEZONE} />;
};

export default BookingPage;
