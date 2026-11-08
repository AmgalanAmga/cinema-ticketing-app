import { z } from "zod";
import { getBookedSeats } from "@/lib/storage";
import { getMovies } from "@/lib/tmdb";
import { isValidShowtime } from "@/lib/schedule";
import { apiError, json } from "@/lib/api";
export const dynamic = "force-dynamic";
export async function GET(request: Request) {
  try {
    const query = Object.fromEntries(new URL(request.url).searchParams);
    const { movieId, date, time } = z
      .object({
        movieId: z.coerce.number().int().positive(),
        date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
        time: z.string().regex(/^\d{2}:\d{2}$/),
      })
      .parse(query);
    if (!isValidShowtime(movieId, date, time, await getMovies()))
      return json(
        { error: "This screening is unavailable or has already started." },
        400,
      );
    return json({ bookedSeats: await getBookedSeats(movieId, date, time) });
  } catch (error) {
    return apiError(error);
  }
}
