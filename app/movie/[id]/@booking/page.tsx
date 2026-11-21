import { getBookableMovie } from "../_lib/movie-page";
import { TIMEZONE } from "@/lib/schedule";
import { getWeeklyShowtimes } from "./_lib/weekly-showtimes";
import { BookingPanel } from "./_components/BookingPanel";

export const dynamic = "force-dynamic";

type BookingPageType = { params: Promise<{ id: string }> };

const BookingPage = async ({ params }: BookingPageType) => {
  const { id } = await params;

  const { movie, movies, hall } = await getBookableMovie(id);
  const { days, schedule } = getWeeklyShowtimes(movie.id, hall, movies);

  return <BookingPanel key={movie.id} movieId={movie.id} title={movie.title} hall={hall} days={days} schedule={schedule} timezone={TIMEZONE} />;
};

export default BookingPage;
