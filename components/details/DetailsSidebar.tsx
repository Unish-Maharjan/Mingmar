import Image from "next/image";
import { ArrowUpRight, Calendar, MessageCircle, Mountain, ShieldCheck, Star } from "lucide-react";
import Button from "@/components/ui/Button";

interface DetailsSidebarProps {
  onOpenInquiry: () => void;
  /** Omitted when the trip has no route map. */
  onOpenMap?: () => void;
  title?: string;
  price?: string | null;
  duration?: string;
  maxAltitude?: string;
  bookingHref?: string;
}

export default function DetailsSidebar({
  onOpenInquiry,
  onOpenMap,
  title = "Everest Base Camp",
  price = "$1,450",
  duration = "14 Days",
  maxAltitude = "5,545m",
  bookingHref = "/booking/everest-base-camp",
}: DetailsSidebarProps) {
  return (
    <aside className="lg:col-span-4">
      <div className="divide-y divide-slate-200/80 border border-slate-200/80 bg-white shadow-xs lg:sticky lg:top-20 lg:max-h-[calc(100dvh-6rem)] lg:overflow-y-auto">
        {/* 1. Trip Summary & Actions */}
        <div className="relative overflow-hidden p-4">
          <span className="pointer-events-none absolute top-4 -left-9 z-10 w-32 -rotate-45 bg-emerald-500 py-1 text-center font-sans text-[10px] font-semibold tracking-wide text-white">
            Special Offer
          </span>

          <div className="flex items-baseline justify-between border-b border-slate-100 pb-3 pt-5">
            <div>
              <span className="font-sans text-xs font-semibold uppercase tracking-wider text-slate-500">
                Trip Summary
              </span>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span className="font-oswald text-3xl font-bold text-[#1C1C1C]">
                  {price ?? "On request"}
                </span>
                <span className="font-sans text-xs text-slate-500">
                  / person
                </span>
              </div>
            </div>
            <span className="rounded-full bg-primary/10 px-3 py-1 font-sans text-[11px] font-semibold text-[#1C1C1C]">
              {duration}
            </span>
          </div>

          <ul className="mt-3 space-y-2 font-sans text-xs text-slate-600 sm:text-sm">
            <li className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2">
                <Mountain aria-hidden="true" className="h-3.5 w-3.5 text-[#C6A76B]" />
                Max Altitude
              </span>
              <span className="font-semibold text-[#1C1C1C]">{maxAltitude}</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2">
                <Calendar aria-hidden="true" className="h-3.5 w-3.5 text-[#C6A76B]" />
                Departures
              </span>
              <span className="font-semibold text-[#1C1C1C]">Private trips</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5 text-[#C6A76B]" />
                Permits &amp; Flights
              </span>
              <span className="font-semibold text-[#1C1C1C]">Included</span>
            </li>
          </ul>

          <div className="mt-4 space-y-2">
            <Button
              href={bookingHref}
              variant="primary"
              className="h-10! w-full font-semibold!"
            >
              Book Now
            </Button>
          </div>

          <div className="mt-4 border-t border-slate-100 pt-4">
            <div className="flex items-center gap-1" aria-label="Rated 5 out of 5">
              {Array.from({ length: 5 }, (_, index) => (
                <Star
                  key={index}
                  aria-hidden="true"
                  className="h-4 w-4 fill-[#fdbe01] text-[#fdbe01]"
                />
              ))}
            </div>
            <p className="mt-2 font-sans text-sm font-medium text-[#1C1C1C]">
              Everest Base Camp Trek, 14 Days
            </p>
            <p className="mt-0.5 font-sans text-xs text-slate-500">
              5.0 / 5 (24 reviews)
            </p>
          </div>
        </div>

        {/* 3. Route Map */}
        {onOpenMap && (
        <div className="p-4">
          <span className="mb-2 block font-sans text-xs text-slate-500">
            Route map:
          </span>
          <button
            type="button"
            onClick={onOpenMap}
            aria-label={`View ${title} route map`}
            className="group relative block h-28 w-full overflow-hidden bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Image
              src="/images/mountain.png"
              alt={`${title} route map preview`}
              fill
              sizes="(min-width: 1024px) 28vw, 92vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-primary/30 transition-colors group-hover:bg-primary/20" />
            <span className="relative z-10 inline-flex h-full w-full items-center justify-center">
              <span className=" bg-white/95 px-4 py-1.5 font-sans text-xs
               font-semibold uppercase tracking-wider text-[#1C1C1C] shadow-sm">
                View Map
              </span>
            </span>
          </button>
        </div>
        )}

        {/* 4. Talk to Guide on WhatsApp */}
        <a
          href=""
          target="_blank"
          rel="noreferrer"
          className="group flex items-center justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-slate-50 sm:px-5"
        >
          <div className="flex items-center gap-3">
            <div className="relative h-11 w-11 shrink-0">
              <Image
                src="/images/team-1.jpg"
                alt="Mingmar"
                fill
                sizes="44px"
                className="rounded-full object-cover object-top"
              />
              <span
                aria-hidden="true"
                className="absolute -right-0.5 -bottom-0.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-emerald-500 text-white ring-2 ring-white"
              >
                <MessageCircle className="h-2.5 w-2.5" />
              </span>
            </div>
            <div>
              <p className="font-sans text-sm font-semibold text-[#1C1C1C]">
                Talk to Expert
              </p>
              <p className="font-sans text-xs text-slate-500">
                Deutsch Mingmar · on WhatsApp
              </p>
            </div>
          </div>

          <ArrowUpRight
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1C1C1C]"
          />
        </a>
      </div>
    </aside>
  );
}
