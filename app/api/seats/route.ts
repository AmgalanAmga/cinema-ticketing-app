import { z } from "zod";
import { getBookedSeats } from "@/lib/storage";
import { getMovies } from "@/lib/tmdb";
import { isValidShowtime } from "@/lib/schedule";
import { apiError, json } from "@/lib/api";
export const dynamic = "force-dynamic";
export const GET = async (request: Request) => {
  try {
    const query = Object.fromEntries(new URL(request.url).searchParams);
    const { movieId, date, time } = z
      .object({
        movieId: z.coerce.number().int().positive(),
        date: z.iso.date(),
        time: z.iso.time({ precision: -1 }),
      })
      .parse(query);
    if (!isValidShowtime(movieId, date, time, await getMovies())) return json({ error: "This screening is unavailable or has already started." }, 400);
    return json({ bookedSeats: await getBookedSeats(movieId, date, time) });
  } catch (error) {
    return apiError(error);
  }
};
