import { tz } from "@date-fns/tz";
import { calendarDate } from "@/utils";
import { hallIds, TIMEZONE } from "@/constants";
import { addDays, differenceInCalendarDays, format, parseISO } from "date-fns";

const HOUR_IN_MS = 3_600_000;

const SCREENING_HOURS = 3;

const DAILY_START_TIMES = ["10:00", "13:00", "16:00", "19:00", "22:00"];

const dateTimeToTimestamp = (date: string, time: string) => parseISO(`${date}T${time}`, { in: tz(TIMEZONE) }).getTime();

export const watchDays = (now = new Date()) => {
  const zone = { in: tz(TIMEZONE) };
  const dayAt = (_: unknown, offset: number) => format(addDays(now, offset, zone), "yyyy-MM-dd", zone);
  return Array.from({ length: 7 }, dayAt);
};

export const endTime = (time: string) => {
  const startHour = Number(time.slice(0, 2));

  const endHour = (startHour + SCREENING_HOURS) % 24;
  return String(endHour).padStart(2, "0") + ":00";
};

const byMovieId = (first: Movie, second: Movie) => first.id - second.id;

export const assignHalls = (movies: Movie[]) => {
  const assignments: Record<number, HallId> = {};

  for (const [index, movie] of movies.entries()) {
    assignments[movie.id] = hallIds[index % hallIds.length];
  }

  return assignments;
};

export const getWeeklySchedule = (movies: Movie[], now = new Date()) => {
  const days = watchDays(now);
  const halls = assignHalls(movies);
  const screenings: { movieId: number; date: string; time: string; endTime: string; started: boolean }[] = [];

  for (const hall of hallIds) {
    const inHall = (movie: Movie) => halls[movie.id] === hall;
    const lineup = movies.filter(inHall).sort(byMovieId);
    if (lineup.length === 0) continue;

    for (const date of days) {
      // Advance the opening movie by one each day, then cycle through the lineup.
      const dayNumber = differenceInCalendarDays(calendarDate(date), calendarDate("1970-01-01"));
      for (const [slot, time] of DAILY_START_TIMES.entries()) {
        const movie = lineup[(dayNumber + slot) % lineup.length];
        screenings.push({ movieId: movie.id, date, time, endTime: endTime(time), started: isSlotInPast(date, time, now.getTime()) });
      }
    }
  }
  return { days, halls, screenings };
};

export const slotEnd = (date: string, time: string) => dateTimeToTimestamp(date, time) + SCREENING_HOURS * HOUR_IN_MS;

export const isSlotInPast = (date: string, time: string, now = Date.now()) => dateTimeToTimestamp(date, time) <= now;

export const isValidShowtime = (movieId: number, date: string, time: string, movies: Movie[], now = new Date()) => {
  const { screenings } = getWeeklySchedule(movies, now);
  const matches = (slot: (typeof screenings)[number]) => slot.movieId === movieId && slot.date === date && slot.time === time && !slot.started;
  return screenings.some(matches);
};
