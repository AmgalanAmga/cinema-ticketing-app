import { tz } from "@date-fns/tz";
import { hallIds, TIMEZONE } from "@/constants";
import { addDays, format, parseISO } from "date-fns";

const zone = { in: tz(TIMEZONE) };
const SHOWTIMES = ["10:00", "13:00", "16:00", "19:00"];

export const watchDays = (now = new Date(), dayCount = 7) => {
  return Array.from({ length: dayCount }, (_, index) => {
    const date = addDays(now, index, zone);
    return format(date, "yyyy-MM-dd", zone);
  });
};

export const isSlotInPast = (date: string, time: string, now = Date.now()) => {
  const start = parseISO(`${date}T${time}`, zone);
  return start.getTime() <= now;
};

export const assignHalls = (movies: Movie[]) => {
  const assignments: Record<number, HallId> = {};

  movies.forEach((movie, index) => {
    assignments[movie.id] = hallIds[index % hallIds.length];
  });

  return assignments;
};

type DailyShowtime = Pick<Screening, "movieId" | "time">;

const getDailyTimetable = (movies: Movie[], halls: Record<number, HallId>): DailyShowtime[] => {
  const timetable = hallIds.flatMap((hall) => {
    const lineup = movies.filter((movie) => halls[movie.id] === hall);
    if (lineup.length === 0) return [];

    return SHOWTIMES.map((time, slot) => ({
      time,
      movieId: lineup[slot % lineup.length].id,
    }));
  });

  return timetable.sort((a, b) => a.time.localeCompare(b.time));
};

const getScreeningsForDate = (date: string, timetable: DailyShowtime[], now: number): Screening[] =>
  timetable.map(({ movieId, time }) => ({
    movieId,
    date,
    time,
    started: isSlotInPast(date, time, now),
  }));

export const getSchedule = (movies: Movie[], dayCount: number, now = new Date()) => {
  const days = watchDays(now, dayCount);
  const halls = assignHalls(movies);
  const timetable = getDailyTimetable(movies, halls);
  const screenings = days.flatMap((date) => getScreeningsForDate(date, timetable, now.getTime()));

  return { days, halls, screenings };
};

export const getWeeklySchedule = (movies: Movie[], now = new Date()) => getSchedule(movies, 7, now);
