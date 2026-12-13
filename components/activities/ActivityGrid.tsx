"use client";

import { useState } from "react";
import ActivityCard from "./ActivityCard";
import { activityItems, type ActivityFilter } from "./activityPackages";

const filters: { id: ActivityFilter; label: string }[] = [
  { id: "all", label: "All Activities" },
  { id: "air-thrill", label: "Air & Thrill" },
  { id: "water", label: "Water" },
  { id: "wildlife", label: "Wildlife" },
];

export default function ActivityGrid() {
  const [activeFilter, setActiveFilter] = useState<ActivityFilter>("all");
  const visibleActivities =
    activeFilter === "all"
      ? activityItems
      : activityItems.filter((item) => item.category === activeFilter);

  return (
    <section
      aria-labelledby="activities-list-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1460px] px-5 sm:px-8 lg:px-16">
        <h2
          className="text-center text-3xl font-semibold uppercase text-[#1A1A1A] sm:text-4xl"
          id="activities-list-heading"
        >
          Explore Adventure Activities
        </h2>
        <p className="mt-3 text-center text-sm text-[#666666]">
          Curated day adventures and wildlife experiences across Nepal.
        </p>

        <div
          aria-label="Filter activities by category"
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

        <div className="mt-8 grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleActivities.map((activity) => (
            <ActivityCard key={activity.id} {...activity} />
          ))}
        </div>
      </div>
    </section>
  );
}
