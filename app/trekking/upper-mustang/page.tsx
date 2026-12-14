import type { Metadata } from "next";
import TrekDetails from "@/components/details/TrekDetails";

export const metadata: Metadata = {
  title: "Everest Base Camp Trek, 14 Days | Deutsch Mingmar",
  description: "Explore the trekking itinerary, trip facts, dates, and highlights.",
};

export default function UpperMustangPage() {
  return <TrekDetails />;
}
