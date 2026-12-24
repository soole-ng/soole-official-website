import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Follow a journey | Soole",
  description:
    "See where a Soole journey is right now.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
