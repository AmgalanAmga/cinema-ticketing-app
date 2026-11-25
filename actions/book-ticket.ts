"use server";

import { getMovies } from "@/lib/tmdb";
import { actionError } from "@/lib/action-error";
import { getMovieSlot, isSlotInPast, watchDays } from "@/lib/schedule";
import { createBooking } from "@/storage/bookings";
import { bookingSchema } from "@/schemas/booking-request";

export const bookTicket = async (input: unknown) => {
  try {
    const data = bookingSchema.parse(input);
    const movies = await getMovies();
    const index = movies.findIndex((movie) => movie.id === data.movieId);
    if (index === -1) return { error: "Movie not found." };

    const movie = movies[index];
    const { hall, time } = getMovieSlot(index);
    const now = new Date();
    const validDate = watchDays(now).includes(data.date);
    if (data.hall !== hall || data.time !== time || !validDate || isSlotInPast(data.date, time, now.getTime())) {
      return { error: "This screening is unavailable. Please choose another showtime." };
    }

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
      total: data.seats.reduce((sum, s) => sum + s.price, 0),
    });

    return { ticketId: ticket.ticketId };
  } catch (error) {
    return actionError(error);
  }
};
