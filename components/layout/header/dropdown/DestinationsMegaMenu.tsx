"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import NavigationMegaMenu from "../NavigationMegaMenu";
import {
  nepalAdventures,
  type AdventureId,
} from "./destinationsMenuData";

function DestinationsPanel() {
  const [selectedAdventure, setSelectedAdventure] =
    useState<AdventureId>("trekking");
  const activeAdventure =
    nepalAdventures.find(
      (adventure) => adventure.id === selectedAdventure,
    ) ?? nepalAdventures[0];

  return (
    <div className="grid gap-6 md:grid-cols-[0.8fr_1.2fr_2.4fr] lg:gap-8">
      <section>
        <h2 className="mb-4 text-xs font-semibold uppercase tracking-wide text-[#666666]">
          Destinations
        </h2>
        <button
          aria-controls="nepal-adventures"
          aria-expanded="true"
          className="flex w-full items-center justify-between border-l-2 border-primary bg-[#F5F5F5] px-3 py-3 text-left text-sm font-semibold text-[#1A1A1A]"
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
                  className={`flex w-full items-center justify-between px-3 py-3 text-left text-sm ${
                    isActive
                      ? "border-l-2 border-primary bg-[#F5F5F5] font-semibold text-[#1A1A1A]"
                      : "border-l-2 border-transparent text-[#666666] hover:bg-[#F5F5F5] hover:text-[#1A1A1A]"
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
          {activeAdventure.packages.map((item) => (
            <li className="border-b border-[#E5E5E5] last:border-b-0" key={item.href}>
              <Link
                className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 px-2 py-3 text-sm text-[#1A1A1A] hover:bg-[#F5F5F5]"
                href={item.href}
              >
                <span className="flex min-w-0 flex-wrap items-baseline gap-x-2">
                  <span>{item.label}</span>
                  <span className="text-xs text-[#666666]">
                    {item.location}
                  </span>
                </span>
                {item.duration && (
                  <span className="text-right text-xs text-[#666666]">
                    {item.duration}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-xs font-semibold text-[#1A1A1A] hover:bg-[#E5AD00]"
          href={activeAdventure.href}
        >
          {activeAdventure.viewAllLabel}
          <ArrowRight aria-hidden="true" size={16} />
        </Link>
      </section>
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
