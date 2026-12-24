// Store UTC, display IST, define cutoffs in IST. India has no DST, so IST is a fixed +05:30.

export const IST_OFFSET_MINUTES = 330;
export type Slot = 'lunch' | 'dinner';

/** Today's date in IST as YYYY-MM-DD. */
export function istDate(at: Date = new Date()): string {
  return new Date(at.getTime() + IST_OFFSET_MINUTES * 60_000).toISOString().slice(0, 10);
}

/** Adds days to a YYYY-MM-DD date. */
/** True for a real calendar date in YYYY-MM-DD form (rejects 2026-13-45, 2026-02-30). */
export function isIsoDate(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const d = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value;
}

export function addDays(date: string, days: number): string {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/** ISO day of week (1 = Monday … 7 = Sunday) for a YYYY-MM-DD date. */
export function isoDow(date: string): number {
  const dow = new Date(`${date}T00:00:00Z`).getUTCDay();
  return dow === 0 ? 7 : dow;
}

/**
 * The UTC instant when changes close for a meal.
 * cutoff "21:00" + prevDay true for service date 2026-11-03 -> 2026-11-02 21:00 IST.
 */
export function cutoffInstant(serviceDate: string, cutoffTime: string, prevDay: boolean): Date {
  const day = prevDay ? addDays(serviceDate, -1) : serviceDate;
  const [h = '0', m = '0'] = cutoffTime.split(':');
  const utcMs = Date.parse(`${day}T${h.padStart(2, '0')}:${m.padStart(2, '0')}:00Z`);
  return new Date(utcMs - IST_OFFSET_MINUTES * 60_000);
}

/** "21:00:00" -> "9:00 pm" */
export function formatTime12h(time: string): string {
  const [hs = '0', ms = '0'] = time.split(':');
  const h = Number(hs);
  const suffix = h >= 12 ? 'pm' : 'am';
  return `${h % 12 === 0 ? 12 : h % 12}:${ms.padStart(2, '0')} ${suffix}`;
}

export const WEEKDAYS: { iso: number; short: string; long: string }[] = [
  { iso: 1, short: 'Mon', long: 'Monday' },
  { iso: 2, short: 'Tue', long: 'Tuesday' },
  { iso: 3, short: 'Wed', long: 'Wednesday' },
  { iso: 4, short: 'Thu', long: 'Thursday' },
  { iso: 5, short: 'Fri', long: 'Friday' },
  { iso: 6, short: 'Sat', long: 'Saturday' },
  { iso: 7, short: 'Sun', long: 'Sunday' },
];

export const SLOT_LABEL: Record<Slot, string> = { lunch: 'Lunch', dinner: 'Dinner' };

/** "2026-11-03" -> "Tue, 3 Nov". `locale` lets an app with a language picker show Odia or Hindi ("or-IN"). */
export function formatServiceDate(date: string, locale = 'en-IN'): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString(locale, { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });
}

/** A timestamptz -> "Mon 9:00 pm" in IST (`locale` as above). */
export function formatIstShort(at: string | Date, locale = 'en-IN'): string {
  return new Date(at).toLocaleString(locale, { timeZone: 'Asia/Kolkata', weekday: 'short', hour: 'numeric', minute: '2-digit' });
}

/** A timestamptz -> "December 2026", the month in IST (price guide "updated" line). */
/** "24 Dec, 3:05 pm" in IST: when a lead or application came in (G2). */
export function formatIstDateTime(at: string | Date, locale = 'en-IN'): string {
  return new Date(at).toLocaleString(locale, { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
}

export function formatIstMonth(at: string | Date, locale = 'en-IN'): string {
  return new Date(at).toLocaleDateString(locale, { timeZone: 'Asia/Kolkata', month: 'long', year: 'numeric' });
}
