"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import Button from "@/components/ui/Button";
import NavigationMegaMenu from "../NavigationMegaMenu";
import {
  nepalAdventures,
  type AdventureId,
} from "./destinationsMenuData";

const adventureImages: Record<AdventureId, string> = {
  trekking: "/images/trekking-hero.jpg",
  expeditions: "/images/hero.webp",
  activities: "/images/hero-1.jpg",
};

function DestinationsPanel() {
  const [selectedAdventure, setSelectedAdventure] =
    useState<AdventureId>("trekking");
  const activeAdventure =
    nepalAdventures.find(
      (adventure) => adventure.id === selectedAdventure,
    ) ?? nepalAdventures[0];

  return (
    <div className="grid gap-6 md:grid-cols-[0.8fr_1.1fr_1.6fr_1.5fr] lg:gap-10">
      <section>
        <h2 className="mb-4 text-xs font-semibold uppercase tracking-wide text-[#666666]">
          Destinations
        </h2>
        <button
          aria-controls="nepal-adventures"
          aria-expanded="true"
          className="flex w-full items-center justify-between rounded-lg border-l-2 border-primary bg-[#FFF8E6] px-3 py-3 text-left text-sm font-semibold text-[#1C1C1C] transition-colors duration-200 hover:bg-primary"
          onFocus={() => setSelectedAdventure("trekking")}
          onMouseEnter={() => setSelectedAdventure("trekking")}
          type="button"
        >
          Nepal
          <ChevronRight aria-hidden="true" size={16} />
        </button>
      </section>

      <section id="nepal-adventures">
        <h2 className="mb-4 text-xs font-semibold uppercase tracking-wide text-[#666666]">
          Adventures
        </h2>
        <ul className="flex flex-col gap-1">
          {nepalAdventures.map((adventure) => {
            const isActive = adventure.id === selectedAdventure;

            return (
              <li key={adventure.id}>
                <Link
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-sm transition-colors duration-200 hover:bg-primary hover:text-[#1C1C1C] ${
                    isActive
                      ? "border-l-2 border-primary bg-[#FFF8E6] font-semibold text-[#1C1C1C]"
                      : "border-l-2 border-transparent text-[#666666]"
                  }`}
                  onFocus={() => setSelectedAdventure(adventure.id)}
                  onMouseEnter={() => setSelectedAdventure(adventure.id)}
                  href={adventure.href}
                >
                  {adventure.label}
                  <ChevronRight aria-hidden="true" size={16} />
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section id="destination-packages">
        <h2 className="mb-4 text-xs font-semibold uppercase tracking-wide text-[#666666]">
          {activeAdventure.label} · Packages
        </h2>
        <ul className="max-h-[55vh] overflow-y-auto">
          {activeAdventure.packages.slice(0, 4).map((item) => (
            <li className="border-b border-[#E5E5E5] last:border-b-0" key={item.href}>
              <Link
                className="grid grid-cols-[1fr_auto] items-center gap-x-4 rounded-lg px-2 py-4 text-sm text-[#1C1C1C] transition-colors duration-200 hover:bg-primary"
                href={item.href}
              >
                <span>{item.label}</span>
                {item.duration && (
                  <span className="text-right text-xs text-[#666666]">
                    {item.duration}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
        <Button
          className="mt-4 px-4 py-3 text-xs"
          href={activeAdventure.href}
          icon={false}
        >
          {activeAdventure.viewAllLabel}
          <ArrowRight aria-hidden="true" size={16} />
        </Button>
      </section>

      <div className="relative min-h-[260px] overflow-hidden rounded-xl bg-[#1C1C1C]">
        <Image
          alt={activeAdventure.label}
          className="object-cover"
          fill
          sizes="(max-width: 1023px) 100vw, 25vw"
          src={adventureImages[activeAdventure.id]}
        />
      </div>
    </div>
  );
}

export default function DestinationsMegaMenu() {
  return (
    <NavigationMegaMenu
      content={<DestinationsPanel />}
      href="/trekking"
      id="destinations"
      label="Destinations"
    />
  );
}
