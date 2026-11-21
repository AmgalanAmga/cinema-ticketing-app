import { tz } from "@date-fns/tz";
import { format, parseISO } from "date-fns";

export const calendarDate = (date: string) => parseISO(date, { in: tz("UTC") });

export const dateLabel = (date: string, pattern = "EEE, MMM d") => format(calendarDate(date), pattern);
