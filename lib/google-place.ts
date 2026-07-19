import { unstable_cache } from "next/cache";
import type { GooglePlaceData, GoogleReview } from "@/types";

const GOOGLE_PLACE_ID = process.env.GOOGLE_PLACE_ID;
const GOOGLE_MAPS_API_KEY = process.env.GOOGLE_MAPS_API_KEY;

const GOOGLE_FIELDS = [
  "name",
  "rating",
  "user_ratings_total",
  "reviews",
  "current_opening_hours",
  "opening_hours",
  "url",
].join(",");

const DAY_ORDER = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];

interface GoogleTimeObject {
  day?: number;
  time?: string;
  hour?: number;
  minute?: number;
}

interface GooglePeriod {
  open?: GoogleTimeObject;
  close?: GoogleTimeObject;
}

interface RawGoogleReview {
  author_name?: unknown;
  profile_photo_url?: unknown;
  rating?: unknown;
  relative_time_description?: unknown;
  text?: unknown;
  time?: unknown;
}

function getIstanbulParts() {
  const formatter = new Intl.DateTimeFormat("tr-TR", {
    timeZone: "Europe/Istanbul",
    weekday: "long",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
  const parts = formatter.formatToParts(new Date());
  const pick = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const dayName = pick("weekday");
  const dayIndex = DAY_ORDER.indexOf(dayName);
  return {
    dayName,
    dayIndex: dayIndex >= 0 ? dayIndex : new Date().getDay(),
    hour: parseInt(pick("hour"), 10),
    minute: parseInt(pick("minute"), 10),
    second: parseInt(pick("second"), 10),
  };
}

function parseOpenTime(open: GoogleTimeObject | undefined | null): { minutes: number; hours: number } | null {
  if (!open) return null;
  if (typeof open.time === "string" && open.time.length >= 4) {
    const hours = parseInt(open.time.slice(0, 2), 10);
    const minutes = parseInt(open.time.slice(2, 4), 10);
    if (!Number.isNaN(hours) && !Number.isNaN(minutes)) return { hours, minutes };
  }
  if (typeof open.hour === "number" && typeof open.minute === "number") {
    return { hours: open.hour, minutes: open.minute };
  }
  return null;
}

function formatTime(hours: number, minutes: number) {
  const h = hours.toString().padStart(2, "0");
  const m = minutes.toString().padStart(2, "0");
  return `${h}.${m}`;
}

function nextOpenMessage(periods: GooglePeriod[] | undefined): string | null {
  if (!Array.isArray(periods) || periods.length === 0) return null;
  const now = getIstanbulParts();
  const currentMinutes = now.hour * 60 + now.minute + now.second / 60;
  const currentDay = now.dayIndex;

  let bestDiffDays = Number.POSITIVE_INFINITY;
  let bestTime: { hours: number; minutes: number } | null = null;

  for (const period of periods) {
    const open = period.open;
    const openDay = typeof open?.day === "number" ? open.day : null;
    const parsed = parseOpenTime(open);
    if (openDay === null || !parsed) continue;

    let diff = (openDay - currentDay + 7) % 7;
    const openMinutes = parsed.hours * 60 + parsed.minutes;
    if (diff === 0 && openMinutes <= currentMinutes) {
      diff += 7;
    }
    if (diff < bestDiffDays || (diff === bestDiffDays && openMinutes < (bestTime ? bestTime.hours * 60 + bestTime.minutes : Number.POSITIVE_INFINITY))) {
      bestDiffDays = diff;
      bestTime = parsed;
    }
  }

  if (!bestTime) return null;

  const timeStr = formatTime(bestTime.hours, bestTime.minutes);
  if (bestDiffDays === 0) return `Bugün ${timeStr}'da açılıyor`;
  if (bestDiffDays === 1) return `Yarın ${timeStr}'da açılıyor`;
  const targetDay = (currentDay + bestDiffDays) % 7;
  const dayName = DAY_ORDER[targetDay];
  return `${dayName} ${timeStr}'da açılıyor`;
}

function normalizeReviews(raw: RawGoogleReview[] | undefined): GoogleReview[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((r) => typeof r.text === "string" && r.text.length > 0)
    .map((r, index) => {
      const text = typeof r.text === "string" ? r.text : "";
      return {
        id: `${typeof r.author_name === "string" ? r.author_name : "guest"}-${index}`,
        authorName: typeof r.author_name === "string" ? r.author_name : "Müşteri",
        profilePhotoUrl: typeof r.profile_photo_url === "string" ? r.profile_photo_url : null,
        rating: typeof r.rating === "number" ? r.rating : 0,
        relativeTime: typeof r.relative_time_description === "string" ? r.relative_time_description : "",
        text,
        timestamp: typeof r.time === "number" ? r.time : undefined,
      };
    });
}

async function fetchGooglePlace(): Promise<GooglePlaceData | null> {
  if (!GOOGLE_PLACE_ID || !GOOGLE_MAPS_API_KEY) {
    return null;
  }

  const url = new URL("https://maps.googleapis.com/maps/api/place/details/json");
  url.searchParams.set("place_id", GOOGLE_PLACE_ID);
  url.searchParams.set("fields", GOOGLE_FIELDS);
  url.searchParams.set("language", "tr");
  url.searchParams.set("key", GOOGLE_MAPS_API_KEY);

  const res = await fetch(url.toString(), {
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error(`Google Places API error: ${res.status}`);
  }

  const json = await res.json();
  const apiResult =
    typeof json === "object" && json !== null && "result" in json
      ? (json as { result: Record<string, unknown> }).result
      : null;
  if (!apiResult) {
    throw new Error("Google Places API result not found");
  }

  const result = apiResult;
  const hoursRaw = result.current_opening_hours ?? result.opening_hours;
  const hours =
    typeof hoursRaw === "object" && hoursRaw !== null
      ? (hoursRaw as Record<string, unknown>)
      : null;
  const { dayName } = getIstanbulParts();

  const isOpen =
    hours && typeof hours.open_now === "boolean" ? hours.open_now : null;
  const periods =
    hours && Array.isArray(hours.periods) ? (hours.periods as GooglePeriod[]) : undefined;
  const nextOpen = !isOpen ? nextOpenMessage(periods) : null;

  const weekdayHours =
    hours && Array.isArray(hours.weekday_text)
      ? (hours.weekday_text as string[])
      : [];

  const rawReviews = Array.isArray(result.reviews)
    ? (result.reviews as RawGoogleReview[])
    : undefined;

  return {
    rating: typeof result.rating === "number" ? result.rating : null,
    totalReviews: typeof result.user_ratings_total === "number" ? result.user_ratings_total : null,
    isOpen,
    nextOpenAt: nextOpen,
    todayName: dayName,
    weekdayHours,
    mapsUrl: typeof result.url === "string" ? result.url : null,
    reviews: normalizeReviews(rawReviews),
  };
}

export const getGooglePlaceData = unstable_cache(
  async (): Promise<GooglePlaceData | null> => {
    try {
      const data = await fetchGooglePlace();
      return data;
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error("Google Place data fetch failed:", error);
      return null;
    }
  },
  ["motoport-google-place"],
  { revalidate: 3600, tags: ["google-place"] }
);
