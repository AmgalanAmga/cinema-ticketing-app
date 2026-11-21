import { tz } from "@date-fns/tz";
import { calendarDate } from "@/utils";
import { hallIds, TIMEZONE } from "@/constants";
import { addDays, differenceInCalendarDays, format, parseISO } from "date-fns";

const zone = { in: tz(TIMEZONE) };
const rotationStart = calendarDate("1970-01-01");

const HOUR_IN_MS = 3_600_000;

const SCREENING_HOURS = 3;

const DAILY_START_TIMES = ["10:00", "13:00", "16:00", "19:00", "22:00"];

const dateTimeToTimestamp = (date: string, time: string) => parseISO(`${date}T${time}`, zone).getTime();

export const watchDays = (now = new Date(), dayCount = 7) => {
  const dayAt = (_: unknown, offset: number) => format(addDays(now, offset, zone), "yyyy-MM-dd", zone);
  return Array.from({ length: dayCount }, dayAt);
};

export const endTime = (time: string) => {
  const startHour = Number(time.slice(0, 2));

  const endHour = (startHour + SCREENING_HOURS) % 24;
  return String(endHour).padStart(2, "0") + ":00";
};

export const assignHalls = (movies: Movie[]) => {
  const assignments: Record<number, HallId> = {};

  for (const [index, movie] of movies.entries()) {
    assignments[movie.id] = hallIds[index % hallIds.length];
  }

  return assignments;
};

const scheduledMovie = (lineup: Movie[], day: number, slot: number) => lineup[(day + slot) % lineup.length];

const rotationDay = (date: string) => differenceInCalendarDays(calendarDate(date), rotationStart);

export const getSchedule = (movies: Movie[], dayCount: number, now = new Date()) => {
  const days = watchDays(now, dayCount);
  const halls = assignHalls(movies);
  const screenings: Screening[] = [];
  const lineups = new Map<HallId, Movie[]>();
  for (const movie of movies) {
    const hall = halls[movie.id];
    const lineup = lineups.get(hall);
    if (lineup) lineup.push(movie);
    else lineups.set(hall, [movie]);
  }

  for (const date of days) {
    const day = rotationDay(date);
    for (const [slot, time] of DAILY_START_TIMES.entries()) {
      const showtime = { date, time, endTime: endTime(time), started: isSlotInPast(date, time, now.getTime()) };
      for (const lineup of lineups.values()) {
        const movie = scheduledMovie(lineup, day, slot);
        screenings.push({ movieId: movie.id, ...showtime });
      }
    }
  }
  return { days, halls, screenings };
};

export const getWeeklySchedule = (movies: Movie[], now = new Date()) => getSchedule(movies, 7, now);

export const slotEnd = (date: string, time: string) => dateTimeToTimestamp(date, time) + SCREENING_HOURS * HOUR_IN_MS;

export const isSlotInPast = (date: string, time: string, now = Date.now()) => dateTimeToTimestamp(date, time) <= now;

export const isValidShowtime = (movieId: number, date: string, time: string, movies: Movie[], now = new Date()) => {
  const slot = DAILY_START_TIMES.indexOf(time);
  if (slot < 0 || !watchDays(now).includes(date) || isSlotInPast(date, time, now.getTime())) return false;

  const halls = assignHalls(movies);
  const hall = halls[movieId];
  if (!hall) return false;

  const inHall = (movie: Movie) => halls[movie.id] === hall;
  return scheduledMovie(movies.filter(inHall), rotationDay(date), slot).id === movieId;
};
