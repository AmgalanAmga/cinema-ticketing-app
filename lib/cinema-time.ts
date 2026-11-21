export const TIMEZONE = process.env.CINEMA_TIMEZONE || "Asia/Ulaanbaatar";

export const localDate = (now = new Date(), timezone = TIMEZONE) =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);

export const addDays = (date: string, count: number) => {
  const day = new Date(date + "T12:00:00Z");
  day.setUTCDate(day.getUTCDate() + count);
  return day.toISOString().slice(0, 10);
};

const wallClockAsUtc = (timestamp: number, timezone: string) => {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });
  const parts = formatter.formatToParts(new Date(timestamp));
  const values: Record<string, string> = {};
  for (const part of parts) values[part.type] = part.value;
  return Date.parse(
    `${values.year}-${values.month}-${values.day}T${values.hour}:${values.minute}:${values.second}Z`,
  );
};

// Convert a cinema wall-clock time to an instant. Recalculate the zone offset for DST zones.
export const slotInstant = (
  date: string,
  time: string,
  timezone = TIMEZONE,
) => {
  const target = Date.parse(`${date}T${time}:00Z`);
  let result = target;
  for (let i = 0; i < 3; i++) {
    const represented = wallClockAsUtc(result, timezone);
    result += target - represented;
  }
  return result;
};

export const dateLabel = (date: string) =>
  new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(date + "T12:00:00Z"));
