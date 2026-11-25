import { endTime } from "@/lib";
import { getMovies } from "@/lib/tmdb";
import { phoneSchema } from "@/schemas/booking";
import { bookingSchema } from "./_schemas/booking";
import { apiError, json } from "@/lib/api";
import { publicTicket } from "@/lib/public-ticket";
import { createBooking, getTicketsByPhone } from "./_libs/bookings";

export const dynamic = "force-dynamic";

export const POST = async (request: Request) => {
  try {
    const data = bookingSchema.parse(await request.json());

    const movies = await getMovies();
    const movie = movies.find((m) => m.id === data.movieId);

    if (!movie) return json({ error: "Movie not found." }, 400);

    const ticket = await createBooking({
      name: data.name,
      hall: data.hall,
      date: data.date,
      time: data.time,
      phone: data.phone,
      movieId: movie.id,
      seats: data.seats,
      movieTitle: movie.title,
      poster: movie.poster_path,
      endTime: endTime(data.time),
      total: data.seats.reduce((sum, s) => sum + s.price, 0),
    });

    return json({ ticketId: ticket.ticketId }, 201);
  } catch (error) {
    return apiError(error);
  }
};

export const GET = async (request: Request) => {
  try {
    const phone = phoneSchema.parse(new URL(request.url).searchParams.get("phone"));
    
    const tickets = await getTicketsByPhone(phone);

    return json({ tickets: tickets.map(publicTicket) });
  } catch (error) {
    return apiError(error);
  }
};
