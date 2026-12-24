export type RideState = "verifying" | "live" | "full" | "closed";

export interface WhatsAppRide {
  code: string;
  state: RideState;
  driver_first_name: string;
  /** Missing until the API that sends it is deployed. */
  driver_initials?: string;
  /** Exactly where: the place, its area and state. Missing as above. */
  pickup?: string;
  dropoff?: string;
  car: string;
  car_color: string;
  origin_address: string;
  origin_state: string;
  destination_address: string;
  destination_state: string;
  departure_date: string;
  confirm_by: string;
  seats_left: number;
  /** What the passenger pays. Money crosses the wire as a string. */
  price: string;
  luggage: string;
  air_conditioning: boolean;
  note: string;
}

/**
 * A journey the Soole team took down on WhatsApp, or a trip a driver posted in
 * the app and the team announced.
 *
 * null means there is no such journey. Anything else going wrong throws, so
 * an API that is briefly down is never shown as a journey that does not exist.
 */
export async function getWhatsAppRide(code: string): Promise<WhatsAppRide | null> {
  // A short code, or the long id of a trip announced to people on the app.
  if (!/^([a-z0-9]{4,12}|[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12})$/i.test(code)) return null;

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/rides/whatsapp-ride/${code}`,
    { next: { revalidate: 30 } },
  );
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Ride lookup failed: ${response.status}`);
  return response.json();
}

const inLagos = (iso: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Lagos", ...options }).format(
    new Date(iso),
  );

export const rideDay = (iso: string) =>
  inLagos(iso, { weekday: "long", day: "numeric", month: "long" }).replace(",", "");

export const rideTime = (iso: string) =>
  inLagos(iso, { hour: "numeric", minute: "2-digit", hour12: true }).toUpperCase();

export const naira = (amount: string) =>
  `₦${Number(amount).toLocaleString("en-NG", { maximumFractionDigits: 0 })}`;
