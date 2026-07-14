import { HOURS } from "./site";

function toMinutes(t: string): number {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}

export function fmt(t: string): string {
  const [h, m] = t.split(":").map(Number);
  const period = h >= 12 ? "p.m." : "a.m.";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${hour12} ${period}` : `${hour12}:${String(m).padStart(2, "0")} ${period}`;
}

export type OpenStatus = {
  isOpen: boolean;
  label: string;
  // e.g. "Closes at 5 p.m." or "Opens Tuesday at 10 a.m."
  detail: string;
};

/**
 * Computes open/closed status for America/Toronto regardless of the
 * visitor's local timezone. Intended to run on the client.
 */
export function getOpenStatus(now: Date = new Date()): OpenStatus {
  // Get current time in Toronto
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Toronto",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);

  const map: Record<string, string> = {};
  for (const p of parts) map[p.type] = p.value;

  const weekdayShort = map.weekday; // "Sun" ... "Sat"
  const dayIndex = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(
    weekdayShort,
  );
  let hour = parseInt(map.hour, 10);
  if (hour === 24) hour = 0;
  const nowMin = hour * 60 + parseInt(map.minute, 10);

  const today = HOURS[dayIndex];

  if (today && today.open && today.close) {
    const openMin = toMinutes(today.open);
    const closeMin = toMinutes(today.close);
    if (nowMin >= openMin && nowMin < closeMin) {
      return {
        isOpen: true,
        label: "Open now",
        detail: `Closes at ${fmt(today.close)}`,
      };
    }
    if (nowMin < openMin) {
      return {
        isOpen: false,
        label: "Closed",
        detail: `Opens today at ${fmt(today.open)}`,
      };
    }
  }

  // Find the next day that is open
  for (let i = 1; i <= 7; i++) {
    const idx = (dayIndex + i) % 7;
    const d = HOURS[idx];
    if (d.open && d.close) {
      const when = i === 1 ? "tomorrow" : d.day;
      return {
        isOpen: false,
        label: "Closed",
        detail: `Opens ${when} at ${fmt(d.open)}`,
      };
    }
  }

  return { isOpen: false, label: "Closed", detail: "" };
}
