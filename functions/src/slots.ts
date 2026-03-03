/* eslint-disable require-jsdoc, valid-jsdoc, object-curly-spacing, max-len */
/**
 * Slot generation: working hours ET, duration, min notice, exclude busy times.
 * All internal times in UTC; display strings use user tz.
 */

const WORKING_TZ = "America/New_York";
const WORK_START_HOUR = 8; // 8 AM ET
const WORK_END_HOUR = 20; // 8 PM ET
const SLOT_DURATION_CALL_MIN = 30;
const SLOT_DURATION_MEETING_MIN = 60;
const MIN_NOTICE_HOURS = 2;
const SLOT_STEP_MIN = 30;

export type EventType = "call" | "meeting";

export interface BusyBlock {
  start: Date;
  end: Date;
}

export interface SlotInput {
  type: EventType;
  fromDate: string; // YYYY-MM-DD
  toDate: string;
  busy: BusyBlock[];
  timezoneDisplay?: string;
}

export interface TimeSlot {
  startUtc: string;
  endUtc: string;
  startLocal: string;
  endLocal: string;
}

/** UTC Date for dateStr at hour:min in America/New_York (handles DST via Intl). */
function atEt(dateStr: string, hour: number, min: number): Date {
  const base = new Date(`${dateStr}T12:00:00Z`);
  const etHour = parseInt(
    base.toLocaleString("en-US", { timeZone: WORKING_TZ, hour: "numeric", hour12: false }),
    10
  );
  const etMin = parseInt(
    base.toLocaleString("en-US", { timeZone: WORKING_TZ, minute: "2-digit" }),
    10
  );
  return new Date(
    base.getTime() + (hour - etHour) * 3600000 + (min - etMin) * 60000
  );
}

/** Get candidate slot start times for one day in ET, returned as UTC Dates. */
function getCandidateStarts(dateStr: string, durationMin: number): Date[] {
  const candidates: Date[] = [];
  for (let hour = WORK_START_HOUR; hour < WORK_END_HOUR; hour++) {
    for (let min = 0; min < 60; min += SLOT_STEP_MIN) {
      const endMin = min + durationMin;
      if (hour === WORK_END_HOUR - 1 && endMin > 60) continue;
      const start = atEt(dateStr, hour, min);
      candidates.push(start);
    }
  }
  return candidates;
}

function overlaps(
  slotStart: Date,
  slotEnd: Date,
  busy: BusyBlock[]
): boolean {
  for (const b of busy) {
    if (slotStart < b.end && slotEnd > b.start) return true;
  }
  return false;
}

function formatInTz(iso: string, tz: string): string {
  const d = new Date(iso);
  return d.toLocaleString("en-US", { timeZone: tz, hour: "numeric", minute: "2-digit", hour12: true });
}

/** Generate available slots for the given range. */
export function generateSlots(input: SlotInput): TimeSlot[] {
  const durationMin =
    input.type === "call" ? SLOT_DURATION_CALL_MIN : SLOT_DURATION_MEETING_MIN;
  const displayTz = input.timezoneDisplay || "UTC";
  const minNotice = new Date(Date.now() + MIN_NOTICE_HOURS * 60 * 60 * 1000);
  const slots: TimeSlot[] = [];
  const from = new Date(input.fromDate + "T00:00:00Z");
  const to = new Date(input.toDate + "T23:59:59Z");

  for (let d = new Date(from); d <= to; d.setDate(d.getDate() + 1)) {
    const dateStr = d.toISOString().slice(0, 10);
    const dayEndEt = atEt(dateStr, WORK_END_HOUR, 0);
    const candidates = getCandidateStarts(dateStr, durationMin);
    for (const start of candidates) {
      const slotStart = new Date(start);
      const slotEnd = new Date(slotStart.getTime() + durationMin * 60 * 1000);
      if (slotStart < minNotice) continue;
      if (slotEnd > dayEndEt) continue;
      if (overlaps(slotStart, slotEnd, input.busy)) continue;
      slots.push({
        startUtc: slotStart.toISOString(),
        endUtc: slotEnd.toISOString(),
        startLocal: formatInTz(slotStart.toISOString(), displayTz),
        endLocal: formatInTz(slotEnd.toISOString(), displayTz),
      });
    }
  }
  return slots;
}

/** Parse FreeBusy response into BusyBlock[]. */
export function parseFreeBusyBusy(calendars: Record<string, { busy?: Array<{ start: string; end: string }> }>, calendarId: string): BusyBlock[] {
  const cal = calendars[calendarId];
  if (!cal || !cal.busy) return [];
  return cal.busy.map((b) => ({ start: new Date(b.start), end: new Date(b.end) }));
}
