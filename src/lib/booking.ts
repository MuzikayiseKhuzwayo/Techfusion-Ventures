export const BOOKING_URL =
  process.env.NEXT_PUBLIC_BOOKING_URL ||
  "https://calendly.com/muzikhuzwayo-techfusion-ventures/30min";

export function getPrefilledBookingUrl(extraParams: Record<string, string>): string {
  const url = new URL(BOOKING_URL);
  for (const [key, value] of Object.entries(extraParams)) {
    if (value) url.searchParams.set(key, value);
  }
  return url.toString();
}
