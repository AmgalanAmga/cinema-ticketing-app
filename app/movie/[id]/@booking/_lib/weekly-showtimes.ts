import { watchDays, getShowtimesForMovie, isSlotInPast } from "@/lib/schedule";

export type BookingSlot = { time: string; endTime: string; started: boolean };

export const getWeeklyShowtimes = (movieId: number, hall: HallId, movies: Movie[], now = new Date()) => {
  const days = watchDays(now);
  const schedule: Record<string, BookingSlot[]> = {};

  for (const date of days) {
    schedule[date] = [];
    for (const slot of getShowtimesForMovie(movieId, hall, date, movies)) {
      const started = isSlotInPast(date, slot.time, now.getTime());
      schedule[date].push({ time: slot.time, endTime: slot.endTime, started });
    }
  }
  return { days, schedule };
};
