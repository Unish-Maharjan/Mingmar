"use client";

import { useState } from "react";
import TrekkingCard from "@/components/ui/Trekkingcard";
import { trekkingPackages, type TrekFilter } from "./trekkingPackages";

const filters: { id: TrekFilter; label: string }[] = [
  { id: "all", label: "All Treks" },
  { id: "beginner", label: "Beginner" },
  { id: "intermediate", label: "Intermediate" },
  { id: "expert", label: "Expert" },
];

export default function Trekkinggrid() {
  const [activeFilter, setActiveFilter] = useState<TrekFilter>("all");
  const visibleTreks =
    activeFilter === "all"
      ? trekkingPackages
      : trekkingPackages.filter((trek) => trek.level === activeFilter);

  return (
    <section
      aria-labelledby="trekking-packages-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1460px] px-5 sm:px-8 lg:px-16">
        <h2
          className="text-center text-3xl font-semibold uppercase text-[#1A1A1A] sm:text-4xl"
          id="trekking-packages-heading"
        >
          Explore Trekking Packages
        </h2>
        <p className="mt-3 text-center text-sm text-[#666666]">
          Distances are approximate and vary by itinerary.
        </p>

        <div
          aria-label="Filter trekking packages by difficulty"
          className="mt-10 flex flex-wrap gap-2 sm:mt-12"
          role="group"
        >
          {filters.map((filter) => {
            const isActive = activeFilter === filter.id;

            return (
              <button
                aria-pressed={isActive}
                className={`border px-4 py-2 text-sm ${
                  isActive
                    ? "border-primary bg-primary font-semibold text-[#1A1A1A]"
                    : "border-[#E5E5E5] text-[#1A1A1A] hover:bg-[#F5F5F5]"
                }`}
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                type="button"
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleTreks.map((trek) => (
            <TrekkingCard key={trek.title} {...trek} />
          ))}
        </div>
      </div>
    </section>
  );
}