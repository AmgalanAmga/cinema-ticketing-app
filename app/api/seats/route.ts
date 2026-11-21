import { getBookedSeats } from "./_libs";
import { seatQuerySchema } from "./_schemas";
import { getMovies } from "@/lib/tmdb";
import { apiError, json } from "@/lib/api";
import { isValidShowtime } from "@/lib";
export const dynamic = "force-dynamic";
export const GET = async (request: Request) => {
  try {
    const query = Object.fromEntries(new URL(request.url).searchParams);
    const { movieId, date, time } = seatQuerySchema.parse(query);
    if (!isValidShowtime(movieId, date, time, await getMovies())) return json({ error: "This screening is unavailable or has already started." }, 400);
    return json({ bookedSeats: await getBookedSeats(movieId, date, time) });
  } catch (error) {
    return apiError(error);
  }
};
