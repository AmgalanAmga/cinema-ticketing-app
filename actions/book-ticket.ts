"use server";

import { getMovies } from "@/lib/tmdb";
import { actionError } from "@/lib/action-error";
import { createBooking } from "@/storage/bookings";
import { isSlotInPast, watchDays } from "@/lib/schedule";
import { bookingSchema } from "@/schemas/booking-request";

export const bookTicket = async (input: unknown) => {
  try {
    const data = bookingSchema.parse(input);
    const movies = await getMovies();
    const movie = movies.find((movie) => movie.id === data.movieId);
    if (!movie) return { error: "Movie not found." };

    const { hall, time } = movie;
    const now = new Date();
    const validDate = watchDays(now).includes(data.date);
    if (data.hall !== hall || data.time !== time || !validDate || isSlotInPast(data.date, time, now.getTime())) {
      return { error: "This screening is unavailable. Please choose another showtime." };
    }

    const ticket = await createBooking({
      name: data.name,
      hall,
      date: data.date,
      time,
      phone: data.phone,
      movieId: movie.id,
      seats: data.seats,
      movieTitle: movie.title,
      poster: movie.poster_path,
      total: data.seats.reduce((sum, s) => sum + s.price, 0),
    });

    return { ticketId: ticket.ticketId };
  } catch (error) {
    return actionError(error);
  }
};
