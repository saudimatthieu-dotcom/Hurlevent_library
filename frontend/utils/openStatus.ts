import type { Dictionary } from "@/locales/fr";
import type { OpeningHours } from "@/types/OpeningHours";

export type OpenStatus = {
  isOpen: boolean;
  label: string;
};

// The hours are a parameter now (they come from Sanity), instead of being imported from data/openingHours.ts
export function getOpenStatus(now: Date, hours: OpeningHours[], t: Dictionary): OpenStatus {
  const dayIndex = (now.getDay() + 6) % 7; // JS: 0 = Sunday → our array starts on Monday
  const today = hours[dayIndex];

  if (!today.open || !today.close) {
    return { isOpen: false, label: t.openStatus.closedToday };
  }

  const time = now.toTimeString().slice(0, 5); // "14:35"

  if (time >= today.open && time < today.close) {
    return { isOpen: true, label: t.openStatus.opensUntil(t.time(today.close)) };
  }

  return { isOpen: false, label: t.openStatus.closedNow };
}
