"use server";

import { getMovies } from "@/lib/tmdb";
import { actionError } from "@/lib/action-error";
import { getWeeklySchedule } from "@/lib/schedule";
import { createBooking } from "@/storage/bookings";
import { bookingSchema } from "@/schemas/booking-request";

export const bookTicket = async (input: unknown) => {
  try {
    const data = bookingSchema.parse(input);
    const movies = await getMovies();
    const movie = movies.find((m) => m.id === data.movieId);

    if (!movie) return { error: "Movie not found." };

    const { halls, screenings } = getWeeklySchedule(movies);
    const available = screenings.some((screening) =>
      screening.movieId === movie.id && screening.date === data.date &&
      screening.time === data.time && !screening.started
    );

    if (halls[movie.id] !== data.hall || !available) {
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
