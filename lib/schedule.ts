import { hallIds } from "./halls.config";
import { addDays, localDate, slotInstant, TIMEZONE } from "./cinema-time";

export { addDays, dateLabel, localDate, slotInstant, TIMEZONE } from "./cinema-time";

const DAILY_START_TIMES = ["10:00", "13:00", "16:00", "19:00", "22:00"];
const SCREENING_HOURS = 3;
const hourInMilliseconds = 60 * 60 * 1000;

export const watchDays = (now = new Date()) => {
  const today = localDate(now);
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
  const daysSince1970 = Math.floor(Date.parse(date + "T00:00:00Z") / (24 * hourInMilliseconds));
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

export const slotEnd = (date: string, time: string, timezone = TIMEZONE) => slotInstant(date, time, timezone) + SCREENING_HOURS * hourInMilliseconds;

export const hasSlotEnded = (date: string, time: string) => slotEnd(date, time) <= Date.now();

export const isSlotInPast = (date: string, time: string, now = Date.now(), timezone = TIMEZONE) => slotInstant(date, time, timezone) <= now;

export const isValidShowtime = (movieId: number, date: string, time: string, movies: Movie[], now = new Date()) => {
  if (!watchDays(now).includes(date)) return false;
  const hall = assignHalls(movies)[movieId];
  if (!hall) return false;

  for (const screening of getShowtimesForMovie(movieId, hall, date, movies)) {
    if (screening.time === time) return !isSlotInPast(date, time, now.getTime());
  }
  return false;
};
