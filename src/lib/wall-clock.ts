/*
 * Event times in the content are wall-clock times in EVENT_TIMEZONE, with no offset
 * ("2027-03-11T19:00:00" = 19:00 in Berlin). To keep them independent of the time zone
 * of the build machine, they are represented as Dates whose UTC fields are exactly those
 * digits. Always format such dates with `timeZone: "UTC"`.
 */

/** "2027-03-11T19:00:00" -> Date whose UTC hours are 19 */
export const parseWallClock = (value: string) => new Date(`${value}Z`);

/** The current moment as wall-clock time in EVENT_TIMEZONE, in the same representation */
export const wallClockNow = () => {
  const parts = new Intl.DateTimeFormat("en", {
    timeZone: "Europe/Berlin",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());

  const get = (type: string) => parts.find((part) => part.type === type)!.value;

  return parseWallClock(
    `${get("year")}-${get("month")}-${get("day")}T${get("hour")}:${get("minute")}:${get("second")}`,
  );
};

/** "YYYY-MM-DD" of a wall-clock date */
export const wallClockDateKey = (date: Date) => date.toISOString().slice(0, 10);
