import type { Metadata } from "next";
import { notFound } from "next/navigation";

import Footer from "@/components/shared/footer";
import { Icons } from "@/components/shared/icons";
import Navbar from "@/components/shared/navbar";
import {
  getWhatsAppRide,
  naira,
  rideDay,
  rideTime,
  type WhatsAppRide,
} from "@/services/whatsapp-ride";
import { contactDetails } from "@/utils/constants";

const APP_STORE = "https://apps.apple.com/ng/app/soole-ng/id6796917558";
const GOOGLE_PLAY = "https://play.google.com/store/apps/details?id=ng.soole.soole_app";
const WHATSAPP_NUMBER = (
  contactDetails.find((item) => item.type === "phone")?.label ?? ""
).replace(/\D/g, "");

type Props = { params: Promise<{ code: string }> };

const seatsText = (count: number) => `${count} ${count === 1 ? "seat" : "seats"}`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { code } = await params;
  const ride = await getWhatsAppRide(code).catch(() => null);
  if (!ride) return { title: "Journey | Soole" };

  // The card WhatsApp shows when the link is sent.
  const title = `${ride.origin_address} to ${ride.destination_address}, ${rideDay(ride.departure_date)}`;
  const description =
    ride.state === "verifying" || ride.state === "live"
      ? `${naira(ride.price)} a seat, ${seatsText(ride.seats_left)} left. ${ride.car}, leaving ${rideTime(ride.departure_date)}.`
      : "This journey is no longer taking passengers.";

  return {
    title: `${title} | Soole`,
    description,
    robots: { index: false },
    openGraph: {
      type: "website",
      siteName: "Sọ̀ọ́lẹ̀",
      title,
      description,
      images: [{ url: "/soole-share.png", width: 1200, height: 630, type: "image/png", alt: "Soole logo" }],
    },
  };
}

function StoreButtons() {
  const button = "flex items-center gap-3 bg-[#042011] px-5 py-3 text-[#F9FFEB]";
  return (
    <div className="flex flex-wrap gap-3">
      <a href={GOOGLE_PLAY} target="_blank" rel="noopener noreferrer" className={button}>
        <Icons.playstore className="size-7" />
        <span className="font-semibold">Google Play</span>
      </a>
      <a href={APP_STORE} target="_blank" rel="noopener noreferrer" className={button}>
        <Icons.appleIcon className="size-7" />
        <span className="font-semibold">App Store</span>
      </a>
    </div>
  );
}

function WhatsAppButton({ message, label }: { message: string; label: string }) {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="flex w-full items-center justify-center gap-3 bg-[#1D754C] px-6 py-4 text-lg font-semibold text-[#F9FFEB] hover:bg-[#165C3B] sm:w-auto"
    >
      <Icons.whatsapp className="size-6" />
      {label}
    </a>
  );
}

function Action({ ride }: { ride: WhatsAppRide }) {
  const journey = `${ride.origin_address} to ${ride.destination_address} journey on ${rideDay(ride.departure_date)}`;
  const link = `https://www.soole.ng/ride/${ride.code}`;

  if (ride.state === "live") {
    return (
      <>
        <h2 className="font-funnel-display text-2xl font-semibold">Driver verified. Book in the app.</h2>
        <p className="mt-2 mb-5 text-[#3B4A41]">
          Search {ride.origin_state} to {ride.destination_state} for {rideDay(ride.departure_date)} and
          choose {ride.driver_first_name}. Your fare is held safely until you are picked up.
        </p>
        <StoreButtons />
      </>
    );
  }
  if (ride.state === "verifying") {
    return (
      <>
        <h2 className="font-funnel-display text-2xl font-semibold">Driver verification in progress</h2>
        <p className="mt-2 mb-5 text-[#3B4A41]">
          Reserve now and pay nothing. We are checking {ride.driver_first_name}&apos;s licence and car, and
          will message you by {rideDay(ride.confirm_by)}, {rideTime(ride.confirm_by)}. Your seat is
          confirmed only when you book it in the app.
        </p>
        <WhatsAppButton
          label="Reserve on WhatsApp"
          message={`Hello Sọ̀ọ́lẹ̀, I want a seat on the ${journey}.\n\nMy name:\nSeats needed:\nLuggage:\n\n${link}`}
        />
      </>
    );
  }
  return (
    <>
      <h2 className="font-funnel-display text-2xl font-semibold">
        {ride.state === "full" ? "All seats are taken" : "This journey is closed"}
      </h2>
      <p className="mt-2 mb-5 text-[#3B4A41]">Tell us where you are going and we will look for another one.</p>
      <WhatsAppButton
        label="Ask about another journey"
        message={`Hello Sọ̀ọ́lẹ̀, I saw the ${journey}. Is there another one?`}
      />
    </>
  );
}

const PASSENGER_STEPS = [
  ["Reserve", "Send us a WhatsApp message with your name and seats. You pay nothing."],
  ["We verify the driver", "We check the licence, the car papers and the car photos."],
  ["Book in the app", "We message you. Verify your NIN, book your seat and pay in the app."],
];

const DRIVER_STEPS = [
  "Install the app and tap Create an account. Already on Soole? Tap I have an account.",
  "Create your own 6-number passcode, then use the phone number you gave us.",
  "Choose Offer a Ride, then add your licence, car papers and car photos.",
  "Add an emergency contact.",
  "Once you are approved, this journey goes live for you.",
];

export default async function RidePage({ params }: Props) {
  const { code } = await params;
  const ride = await getWhatsAppRide(code);
  if (!ride) notFound();

  const open = ride.state === "verifying" || ride.state === "live";
  const facts: [string, string][] = [
    ["States", `${ride.origin_state} to ${ride.destination_state}`],
    ["Car", [ride.car, ride.car_color].filter(Boolean).join(", ")],
    ["Driver", ride.driver_first_name],
    ...(open ? ([["Seats left", String(ride.seats_left)]] as [string, string][]) : []),
    ["Luggage", ride.luggage],
    ["Air conditioning", ride.air_conditioning ? "Yes" : "No"],
    ...(ride.note ? ([["Note", ride.note]] as [string, string][]) : []),
  ];

  return (
    <main className="bg-[#F9FFEB] text-[#042011]">
      <Navbar whiteBg />
      <div className="mx-auto max-w-3xl px-5 pt-4 pb-20 sm:px-8">
        <h1 className="font-funnel-display text-5xl leading-[1.02] font-bold tracking-tight break-words sm:text-7xl">
          {ride.origin_address}
          <span className="block text-[#1D754C]">to {ride.destination_address}</span>
        </h1>
        <p className="mt-4 text-lg text-[#3B4A41]">
          {rideDay(ride.departure_date)}, {rideTime(ride.departure_date)}
        </p>

        <p className="mt-6 border-t-2 border-[#042011] pt-5">
          <span className="font-funnel-display text-4xl font-bold sm:text-5xl">{naira(ride.price)}</span>{" "}
          <span className="text-lg text-[#3B4A41]">a seat, all fees included</span>
        </p>

        <section className="mt-6 border-t border-[#042011]/20 pt-6">
          <Action ride={ride} />
        </section>

        <dl className="mt-10 border-b border-[#042011]/20">
          {facts.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-6 border-t border-[#042011]/20 py-3">
              <dt className="shrink-0 text-[#3B4A41]">{label}</dt>
              <dd className="text-right font-medium">{value}</dd>
            </div>
          ))}
        </dl>

        {ride.state === "verifying" && (
          <>
            <section className="mt-14">
              <h2 className="font-funnel-display text-2xl font-semibold">How it works</h2>
              <ol className="mt-4">
                {PASSENGER_STEPS.map(([title, text], index) => (
                  <li key={title} className="flex gap-5 border-t border-[#042011]/20 py-4">
                    <span className="font-funnel-display w-8 shrink-0 text-3xl leading-none font-bold text-[#1D754C]">
                      {index + 1}
                    </span>
                    <span>
                      <strong className="block font-semibold">{title}</strong>
                      <span className="text-[#3B4A41]">{text}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </section>

            <section id="driver" className="mt-14 bg-[#C9EC7C] p-6 sm:p-8">
              <h2 className="font-funnel-display text-2xl font-semibold">
                Are you {ride.driver_first_name}? Finish here to accept passengers.
              </h2>
              <ol className="mt-4 mb-6 list-decimal space-y-2 pl-5">
                {DRIVER_STEPS.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <StoreButtons />
            </section>
          </>
        )}
      </div>
      <Footer />
    </main>
  );
}
