import { getWeeklySchedule } from "@/lib";

export type BookingSlot = { time: string; endTime: string; started: boolean };

export const getWeeklyShowtimes = (movieId: number, movies: Movie[], now = new Date()) => {
  const { days, screenings } = getWeeklySchedule(movies, now);
  const schedule: Record<string, BookingSlot[]> = {};

  for (const date of days) schedule[date] = [];

  for (const slot of screenings) {
    if (slot.movieId === movieId) schedule[slot.date].push({ time: slot.time, endTime: slot.endTime, started: slot.started });
  }
  
  return { days, schedule };
};
