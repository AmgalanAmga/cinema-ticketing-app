import { tz } from "@date-fns/tz";
import { hallIds, TIMEZONE } from "@/constants";
import { addDays, format, parseISO } from "date-fns";

const zone = { in: tz(TIMEZONE) };
const SHOWTIMES = ["10:00", "13:00", "16:00", "19:00"];

export const getTodayDate = (now = new Date()) =>
  format(now, "yyyy-MM-dd", zone);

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

export const getMovieSlot = (index: number) => ({
  hall: hallIds[index % hallIds.length],
  time: SHOWTIMES[Math.floor(index / hallIds.length)],
});
