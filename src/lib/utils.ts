import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { TIME_ZONE } from "@/lib/contants";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const ISO_DATE_FORMAT = new Intl.DateTimeFormat("en-CA", {
  timeZone: TIME_ZONE,
});

export const getToday = () => ISO_DATE_FORMAT.format(new Date());

export const addDays = (value: string, days: number) => {
  const date = new Date(`${value}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
};
