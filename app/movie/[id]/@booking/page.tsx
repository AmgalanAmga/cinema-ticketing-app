import { BookingPanel } from "@/components/booking/BookingPanel";
import { getBookableMovie } from "@/lib/movie-page";
import { watchDays, getShowtimesForMovie, isSlotInPast, TIMEZONE } from "@/lib/schedule";

export const dynamic = "force-dynamic";

type BookingPageType = { params: Promise<{ id: string }> };

const BookingPage = async ({ params }: BookingPageType) => {
  const { id } = await params;
  // Booking only needs the catalog, not the details/trailer request.
  const { movie, movies, hall } = await getBookableMovie(id);
  const days = watchDays();
  const schedule = Object.fromEntries(
    days.map((date) => [
      date,
      getShowtimesForMovie(movie.id, hall, date, movies).map((slot) => ({
        ...slot,
        started: isSlotInPast(date, slot.time),
      })),
    ]),
  );
  return <BookingPanel key={movie.id} movieId={movie.id} title={movie.title} hall={hall} days={days} schedule={schedule} timezone={TIMEZONE} />;
};

export default BookingPage;
