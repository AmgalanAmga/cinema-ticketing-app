import { hallIds } from "./halls.config";
import type { HallId, Movie } from "./types";
export const SLOT_CONFIG = { startHour: 10, lengthHours: 3, count: 5 };
export const TIMEZONE = process.env.CINEMA_TIMEZONE || "Asia/Ulaanbaatar";
export function localDate(now = new Date(), timezone = TIMEZONE) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}
export function addDays(date: string, count: number) {
  return new Date(Date.parse(date + "T12:00:00Z") + count * 86400000)
    .toISOString()
    .slice(0, 10);
}
export const watchDays = (now = new Date()) =>
  Array.from({ length: 7 }, (_, i) => addDays(localDate(now), i));
// Convert a cinema wall-clock time to an instant. Recalculate the zone offset for DST zones.
export function slotInstant(date: string, time: string, timezone = TIMEZONE) {
  const target = Date.parse(`${date}T${time}:00Z`);
  let result = target;
  for (let i = 0; i < 3; i++) {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: timezone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    }).formatToParts(new Date(result));
    const p = Object.fromEntries(parts.map((p) => [p.type, p.value]));
    const represented = Date.parse(
      `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:${p.second}Z`,
    );
    result += target - represented;
  }
  return result;
}
export function assignHalls(movies: Movie[]) {
  return Object.fromEntries(
    [...movies]
      .sort((a, b) => a.id - b.id)
      .map((m, i) => [m.id, hallIds[i % hallIds.length]]),
  ) as Record<number, HallId>;
}
export const slotTimes = () =>
  Array.from(
    { length: SLOT_CONFIG.count },
    (_, s) =>
      `${String((SLOT_CONFIG.startHour + s * SLOT_CONFIG.lengthHours) % 24).padStart(2, "0")}:00`,
  );
export function endTime(time: string) {
  return `${String((Number(time.slice(0, 2)) + SLOT_CONFIG.lengthHours) % 24).padStart(2, "0")}:00`;
}
// Example: a 22:00 screening expires at 01:00 on the following calendar day.
export const slotEnd = (date: string, time: string, timezone = TIMEZONE) =>
  slotInstant(date, time, timezone) + SLOT_CONFIG.lengthHours * 3600000;
export function getSchedule(hall: HallId, date: string, movies: Movie[]) {
  const assignments = assignHalls(movies);
  const pool = [...movies]
    .filter((m) => assignments[m.id] === hall)
    .sort((a, b) => a.id - b.id);
  if (!pool.length) return [];
  // Fixed epoch keeps an existing date's schedule stable when midnight passes.
  const dayOffset = Math.floor(Date.parse(date + "T00:00:00Z") / 86400000);
  return slotTimes().map((time, s) => ({
    movieId: pool[(s + dayOffset) % pool.length].id,
    time,
    endTime: endTime(time),
    hall,
    date,
  }));
}
// Every result belongs to this movie and hall; a movie may have zero slots.
export const getShowtimesForMovie = (
  movieId: number,
  hall: HallId,
  date: string,
  movies: Movie[],
) => getSchedule(hall, date, movies).filter((s) => s.movieId === movieId);
// At exactly the start instant, a screening has already started.
export const isSlotInPast = (
  date: string,
  time: string,
  now = Date.now(),
  timezone = TIMEZONE,
) => slotInstant(date, time, timezone) <= now;
// Only the seven visible dates and the assigned movie's slots can be booked.
export function isValidShowtime(
  movieId: number,
  date: string,
  time: string,
  movies: Movie[],
  now = new Date(),
) {
  const hall = assignHalls(movies)[movieId];
  return (
    !!hall &&
    watchDays(now).includes(date) &&
    getShowtimesForMovie(movieId, hall, date, movies).some(
      (s) => s.time === time,
    ) &&
    !isSlotInPast(date, time, now.getTime())
  );
}
export const dateLabel = (date: string) =>
  new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(date + "T12:00:00Z"));

export const hasSlotEnded = (date: string, time: string) =>
  slotEnd(date, time) <= Date.now();
