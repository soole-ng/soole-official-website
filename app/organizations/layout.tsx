import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "For transport companies | Soole",
  description:
    "Manage drivers, vehicles, intercity trips and payouts on one secure dashboard.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
