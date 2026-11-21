import { getMovies } from "@/lib/tmdb";
import { assignHalls, isValidShowtime, endTime } from "@/lib/schedule";
import { getHallSeats } from "@/lib/halls.config";
import { publicTicket } from "@/lib/public-ticket";
import { bookingSchema, phoneSchema } from "@/lib/validation";
import { createBooking, getTicketsByPhone } from "@/lib/storage";
import { apiError, json } from "@/lib/api";
import { rateLimited, sameOrigin } from "@/lib/request-checks";
export const dynamic = "force-dynamic";
export const POST = async (request: Request) => {
  try {
    if (!sameOrigin(request)) return json({ error: "Invalid request origin." }, 403);
    if (rateLimited(request, "book", 10)) return json({ error: "Please wait a minute before trying again." }, 429);
    const data = bookingSchema.parse(await request.json());
    if (data.seats.length < 1 || data.seats.length > 8) return json({ error: "Choose between 1 and 8 seats." }, 400);
    const movies = await getMovies();
    if (!isValidShowtime(data.movieId, data.date, data.time, movies))
      return json(
        {
          error: "This showtime is invalid or has already started. Please choose another screening.",
        },
        400,
      );
    const movie = movies.find((m) => m.id === data.movieId)!;
    const hall = assignHalls(movies)[movie.id];
    const allSeats = getHallSeats(hall);
    const seats = allSeats.filter((s) => data.seats.includes(s.id));
    if (seats.length !== data.seats.length) return json({ error: "One or more seats do not exist in this hall." }, 400);
    // Never trust a browser-supplied price, movie title, or hall. Compute them here.
    const ticket = await createBooking({
      name: data.name,
      phone: data.phone,
      movieId: movie.id,
      movieTitle: movie.title,
      poster: movie.poster_path,
      hall,
      date: data.date,
      time: data.time,
      endTime: endTime(data.time),
      seats,
      total: seats.reduce((sum, s) => sum + s.price, 0),
    });
    return json({ ticketId: ticket.ticketId }, 201);
  } catch (error) {
    return apiError(error);
  }
};
export const GET = async (request: Request) => {
  try {
    if (rateLimited(request, "lookup", 6)) return json({ error: "Too many lookups. Try again in a minute." }, 429);
    const phone = phoneSchema.parse(new URL(request.url).searchParams.get("phone"));
    const tickets = await getTicketsByPhone(phone);
    return json({
      tickets: tickets.map(publicTicket),
    });
  } catch (error) {
    return apiError(error);
  }
};
