"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MapPin, Search } from "lucide-react";
import { activityItems } from "@/components/activities/activityPackages";
import { expeditionPackages } from "@/components/expeditions/expeditionPackages";
import { trekkingPackages } from "@/components/trekking/trekkingPackages";

interface SearchEntry {
  title: string;
  location: string;
  category: string;
  href: string;
}

const allTrips: SearchEntry[] = [
  ...trekkingPackages.map((item) => ({
    title: item.title,
    location: item.location,
    category: "Trekking",
    href: `/trekking#${item.href.split("/").filter(Boolean).pop()}`,
  })),
  ...expeditionPackages.map((item) => ({
    title: item.title,
    location: item.location,
    category: "Expedition",
    href: `/expeditions#${item.href.split("/").filter(Boolean).pop()}`,
  })),
  ...activityItems.map((item) => ({
    title: item.title,
    location: item.location,
    category: "Activity",
    href: `/activities#${item.id}`,
  })),
];

export default function TripSearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? allTrips
        .filter(
          (trip) =>
            trip.title.toLowerCase().includes(trimmed) ||
            trip.location.toLowerCase().includes(trimmed) ||
            trip.category.toLowerCase().includes(trimmed),
        )
        .slice(0, 6)
    : [];

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const firstMatch = matches[0];
    if (firstMatch) {
      setOpen(false);
      router.push(firstMatch.href);
    } else if (trimmed) {
      setOpen(false);
      router.push("/trekking");
    }
  }

  return (
    <div className="relative z-20 -mt-7 px-5 sm:-mt-8 sm:px-8">
      <div className="relative mx-auto max-w-md sm:max-w-lg">
        <form
          className="flex items-center gap-3 rounded-full border border-[#E5E5E5] bg-[#FFF8E6] px-6 py-4 shadow-lg"
          onSubmit={handleSubmit}
          role="search"
        >
          <Search
            aria-hidden="true"
            className="shrink-0 text-[#1C1C1C]"
            size={18}
            strokeWidth={2}
          />
          <input
            aria-label="Find your perfect trips with us"
            className="w-full bg-transparent text-sm text-[#1C1C1C] placeholder:text-[#666666] focus:outline-none sm:text-base"
            onBlur={() => setTimeout(() => setOpen(false), 150)}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            placeholder="Find your perfect trips with us"
            type="search"
            value={query}
          />
        </form>

        {open && trimmed.length > 0 && (
          <div className="absolute inset-x-0 top-full mt-2 overflow-hidden rounded-2xl border border-[#E5E5E5] bg-[#FFF8E6] shadow-lg">
            {matches.length > 0 ? (
              <ul>
                {matches.map((trip) => (
                  <li key={trip.href}>
                    <Link
                      className="flex items-center justify-between gap-3 px-5 py-3 text-sm hover:bg-[#FFF8E6]"
                      href={trip.href}
                      onClick={() => setOpen(false)}
                    >
                      <div className="min-w-0">
                        <p className="truncate font-medium text-[#1C1C1C]">
                          {trip.title}
                        </p>
                        <p className="flex items-center gap-1 text-xs text-[#666666]">
                          <MapPin aria-hidden="true" size={12} />
                          {trip.location}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full bg-[#FFF8E6] px-2.5 py-1 text-xs text-[#666666]">
                        {trip.category}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="px-5 py-3 text-sm text-[#666666]">
                No trips found for &ldquo;{query.trim()}&rdquo;.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
