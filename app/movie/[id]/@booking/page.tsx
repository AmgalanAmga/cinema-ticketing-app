import { getBookableMovie } from "../_libs";
import { watchDays } from "@/lib/schedule";
import { BookingPanel } from "./_components";

export const dynamic = "force-dynamic";

const BookingPage = async ({ params }: PageProps<"/movie/[id]">) => {
  const { id } = await params;

  const movie = await getBookableMovie(id);
  const now = new Date();

  return <BookingPanel key={movie.id} movieId={movie.id} title={movie.title} hall={movie.hall} days={watchDays(now)} dailyTime={movie.time} initialNow={now.getTime()} />;
};

export default BookingPage;
