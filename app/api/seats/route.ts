import { getBookedSeats } from "./_libs/get-booked-seats";
import { apiError, json } from "@/lib/api";
import { seatQuerySchema } from "./_schemas/seats";

export const dynamic = "force-dynamic";

export const GET = async (request: Request) => {
  try {
    const query = Object.fromEntries(new URL(request.url).searchParams);

    const { movieId, date, time } = seatQuerySchema.parse(query);

    return json({ bookedSeats: await getBookedSeats(movieId, date, time) });
  } catch (error) {
    return apiError(error);
  }
};
