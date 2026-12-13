const DATE_ONLY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

export function formatLocalDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function formatLocalMonthKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${year}-${month}`;
}

export function startOfLocalMonth(date: Date = new Date()): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

export function shiftLocalMonth(date: Date, deltaMonths: number): Date {
  return new Date(date.getFullYear(), date.getMonth() + deltaMonths, 1);
}

export function parseLocalDate(value?: string): Date | null {
  if (!value) return null;
  const trimmed = value.trim();
  const match = DATE_ONLY_PATTERN.exec(trimmed);
  if (match) {
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const parsed = new Date(year, month - 1, day);
    if (
      parsed.getFullYear() === year &&
      parsed.getMonth() === month - 1 &&
      parsed.getDate() === day
    ) {
      return parsed;
    }
    return null;
  }
  const parsed = new Date(trimmed);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

export function normalizeAttendanceDateKey(value?: string): string {
  if (!value) return "";
  const trimmed = value.trim();
  const match = DATE_ONLY_PATTERN.exec(trimmed);
  if (match) {
    const parsed = parseLocalDate(trimmed);
    return parsed ? formatLocalDateKey(parsed) : "";
  }
  const parsed = parseLocalDate(trimmed);
  return parsed ? formatLocalDateKey(parsed) : "";
}

export function toDateInputValue(value?: string): string {
  if (!value) return formatLocalDateKey(new Date());
  const parsed = parseLocalDate(value);
  return parsed ? formatLocalDateKey(parsed) : formatLocalDateKey(new Date());
}

export function localDateToISOString(value: string): string {
  const parsed = parseLocalDate(value);
  if (!parsed) return new Date().toISOString();
  return new Date(
    parsed.getFullYear(),
    parsed.getMonth(),
    parsed.getDate(),
    12,
    0,
    0,
    0
  ).toISOString();
}

export function formatDisplayDate(value?: string, locale = "en-GB"): string {
  const parsed = parseLocalDate(value);
  if (!parsed) return "-";
  return parsed.toLocaleDateString(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export interface CalendarDayCell {
  day: number;
  dateKey: string;
}

export interface MonthCalendarGrid {
  year: number;
  monthIndex: number;
  monthKey: string;
  daysInMonth: number;
  leadingEmptyCells: number;
  days: CalendarDayCell[];
}

export function getMonthCalendarGrid(date: Date): MonthCalendarGrid {
  const year = date.getFullYear();
  const monthIndex = date.getMonth();
  const monthKey = `${year}-${String(monthIndex + 1).padStart(2, "0")}`;
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const leadingEmptyCells = new Date(year, monthIndex, 1).getDay();
  const days: CalendarDayCell[] = Array.from({ length: daysInMonth }, (_, i) => {
    const day = i + 1;
    return {
      day,
      dateKey: `${monthKey}-${String(day).padStart(2, "0")}`,
    };
  });

  return {
    year,
    monthIndex,
    monthKey,
    daysInMonth,
    leadingEmptyCells,
    days,
  };
}
