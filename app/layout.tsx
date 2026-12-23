import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Funnel_Display,
  Source_Serif_4,
} from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/shared/providers";
import GoogleTag from "@/components/shared/google-tag";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const funnelDisplay = Funnel_Display({
  variable: "--font-funnel-display",
  subsets: ["latin"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
});

const DESCRIPTION =
  "Share a ride across Nigeria with verified drivers and passengers.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.soole.ng"),
  title: "Soole - Home",
  description: DESCRIPTION,
  // The preview card WhatsApp, Facebook and others show for a shared link.
  // WhatsApp skips large images, so keep the file well under 300 KB. It also
  // caches by URL: rename the file if the picture ever changes.
  openGraph: {
    type: "website",
    siteName: "Sọ̀ọ́lẹ̀",
    title: "Sọ̀ọ́lẹ̀: Travel together, comfortably and safely",
    description: DESCRIPTION,
    images: [
      {
        url: "/soole-share.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Soole logo",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} ${funnelDisplay.variable} ${sourceSerif.variable} antialiased`}
      >
        <Providers>{children}</Providers>
        <GoogleTag />
      </body>
    </html>
  );
}
