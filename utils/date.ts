import { tz } from "@date-fns/tz";
import { addDays as addCalendarDays, format, parseISO } from "date-fns";

const calendarDate = (date: string) => parseISO(date, { in: tz("UTC") });

export const dateLabel = (date: string, pattern = "EEE, MMM d") => format(calendarDate(date), pattern);

export const localDate = (now: Date, timezone: string) => format(now, "yyyy-MM-dd", { in: tz(timezone) });

export const addDays = (date: string, count: number) => format(addCalendarDays(calendarDate(date), count), "yyyy-MM-dd");

export const dateTimeToTimestamp = (date: string, time: string, timezone: string) => parseISO(`${date}T${time}`, { in: tz(timezone) }).getTime();
