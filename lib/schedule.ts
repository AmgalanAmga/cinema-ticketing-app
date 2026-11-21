import { tz } from "@date-fns/tz";
import { addDays as addCalendarDays, format, parseISO } from "date-fns";
import { calendarDate } from "@/utils";
import { hallIds, TIMEZONE } from "@/constants";

const MINUTE_IN_MS = 60_000;

const HOUR_IN_MS = 60 * MINUTE_IN_MS;

const SCREENING_HOURS = 3;

const DAILY_START_TIMES = ["10:00", "13:00", "16:00", "19:00", "22:00"];

const localDate = (now: Date, timezone: string) => format(now, "yyyy-MM-dd", { in: tz(timezone) });

const addDays = (date: string, count: number) => format(addCalendarDays(calendarDate(date), count), "yyyy-MM-dd");

const dateTimeToTimestamp = (date: string, time: string, timezone: string) => parseISO(`${date}T${time}`, { in: tz(timezone) }).getTime();

export const watchDays = (now = new Date()) => {
  const today = localDate(now, TIMEZONE);
  const days: string[] = [];
  for (let day = 0; day < 7; day++) {
    days.push(addDays(today, day));
  }
  return days;
};

export const endTime = (time: string) => {
  const startHour = Number(time.slice(0, 2));
  let endHour = startHour + SCREENING_HOURS;
  if (endHour >= 24) endHour -= 24;
  return String(endHour).padStart(2, "0") + ":00";
};

const byMovieId = (first: Movie, second: Movie) => first.id - second.id;

// Movies take turns using halls A, B, and C in movie ID order.
export const assignHalls = (movies: Movie[]) => {
  const sortedMovies = [...movies].sort(byMovieId);
  const assignments: Record<number, HallId> = {};
  for (const [index, movie] of sortedMovies.entries()) {
    assignments[movie.id] = hallIds[index % hallIds.length];
  }
  return assignments;
};

// Advance the opening movie by one each day, wrapping back to the first.
const firstMovieIndex = (date: string, movieCount: number) => {
  const daysSince1970 = Math.floor(Date.parse(date + "T00:00:00Z") / (24 * HOUR_IN_MS));
  return daysSince1970 % movieCount;
};

export const getSchedule = (hall: HallId, date: string, movies: Movie[]) => {
  const assignments = assignHalls(movies);
  const belongsToHall = (movie: Movie) => assignments[movie.id] === hall;
  const hallMovies = movies.filter(belongsToHall).sort(byMovieId);
  if (hallMovies.length === 0) return [];

  let movieIndex = firstMovieIndex(date, hallMovies.length);
  const screenings = [];
  for (const time of DAILY_START_TIMES) {
    screenings.push({
      movieId: hallMovies[movieIndex].id,
      time,
      endTime: endTime(time),
      hall,
      date,
    });
    movieIndex++;
    if (movieIndex === hallMovies.length) movieIndex = 0;
  }
  return screenings;
};

export const getShowtimesForMovie = (movieId: number, hall: HallId, date: string, movies: Movie[]) => {
  const schedule = getSchedule(hall, date, movies);
  const matchesMovie = (screening: { movieId: number }) => screening.movieId === movieId;
  return schedule.filter(matchesMovie);
};

export const slotEnd = (date: string, time: string, timezone = TIMEZONE) => dateTimeToTimestamp(date, time, timezone) + SCREENING_HOURS * HOUR_IN_MS;

export const isSlotInPast = (date: string, time: string, now = Date.now(), timezone = TIMEZONE) => dateTimeToTimestamp(date, time, timezone) <= now;

export const isValidShowtime = (movieId: number, date: string, time: string, movies: Movie[], now = new Date()) => {
  if (!watchDays(now).includes(date)) return false;
  const hall = assignHalls(movies)[movieId];
  if (!hall) return false;

  for (const screening of getShowtimesForMovie(movieId, hall, date, movies)) {
    if (screening.time === time) return !isSlotInPast(date, time, now.getTime());
  }
  return false;
};
