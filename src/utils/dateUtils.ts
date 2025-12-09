import { startOfMonth, differenceInCalendarDays, startOfWeek } from "date-fns";

export function weekOfMonth(date: Date): number {
  const s = startOfMonth(date);
  const mondayStart = (d: Date) => startOfWeek(d, { weekStartsOn: 1 });
  const diffDays = differenceInCalendarDays(mondayStart(date), mondayStart(s));
  return Math.floor(diffDays / 7) + 1; // returns 1..5
}
