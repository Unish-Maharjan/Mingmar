"use client";

import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import {
  ArrowUp,
  Backpack,
  BookOpen,
  CalendarDays,
  CircleHelp,
  ClipboardCheck,
  CirclePlus,
  CloudSun,
  FileText,
  Info,
  List,
  Mountain,
  Route,
  Shuffle,
  Sparkles,
  Star,
  Utensils,
} from "lucide-react";
import Button from "@/components/ui/Button";
import TrekkingCard from "@/components/ui/Trekkingcard";
import Detailhero from "./Hero";
import DetailsFaqAndReviews from "./DetailsFaqAndReviews";
import DetailsGearAndSeasons from "./TripRequirements";
import DetailsInclusions from "./TripInclusions";
import DetailsItinerary from "./ShortItenary";
import DetailedItinerary from "./DetailedItinerary";
import DatesAvailability from "./DatesAvailability";
import { InquiryModal, RouteMapModal } from "./DetailsModals";
import DetailsOverview from "./TripOverview";
import DetailsSectionHeader from "./DetailsSectionHeader";
import DetailsSidebar from "./DetailsSidebar";
import { EVEREST_TRIP, type TripData } from "./everestData";
import TripSeasons from "./TripSeasons";
import {
  TripAddOns,
  TripConclusion,
  TripDownloads,
  TripInfoSections,
  TripNotices,
} from "./TripExtras";

const SECTION_TABS = [
  { id: "overview", target: "overview", label: "Overview", icon: Info },
  { id: "highlights", target: "highlights", label: "Highlights", icon: Sparkles },
  { id: "itinerary", target: "itinerary", label: "Short Itinerary", icon: List },
  { id: "availability", target: "availability", label: "Availability", icon: CalendarDays },
  { id: "detailed-itinerary", target: "detailed-itinerary", label: "Itinerary", icon: Route },
  { id: "included", target: "included", label: "Inclusions", icon: ClipboardCheck },
  { id: "essential-info", target: "essential-info", label: "Essential Info", icon: FileText },
  { id: "food-accommodation", target: "food-accommodation", label: "Food & Stay", icon: Utensils },
  { id: "flexible-options", target: "flexible-options", label: "Flexible Options", icon: Shuffle },
  { id: "add-ons", target: "add-ons", label: "Add-ons", icon: CirclePlus },
  { id: "gear", target: "gear", label: "Gear", icon: Backpack },
  { id: "seasons", target: "seasons", label: "Seasons", icon: CloudSun },
  { id: "faq", target: "faq", label: "FAQ", icon: CircleHelp },
  { id: "reviews", target: "reviews", label: "Reviews", icon: Star },
  { id: "resources", target: "resources", label: "Resources", icon: BookOpen },
  { id: "conclusion", target: "conclusion", label: "Related", icon: Mountain },
];

export default function TrekDetails({ trip = EVEREST_TRIP }: { trip?: TripData }) {
  const lenis = useLenis();
  // Tabs for optional sections only show when the dashboard has content for them.
  const optional: Record<string, boolean> = {
    "essential-info": Boolean(trip.infoSections?.some((s) => s.id === "essential-info")),
    "food-accommodation": Boolean(trip.infoSections?.some((s) => s.id === "food-accommodation")),
    "flexible-options": Boolean(trip.infoSections?.some((s) => s.id === "flexible-options")),
    "add-ons": Boolean(trip.addOns?.length),
    resources: Boolean(trip.downloads?.length),
    conclusion: trip.related.length > 0,
  };
  const tabs = SECTION_TABS.filter((tab) => optional[tab.id] ?? true);
  const bookingHref = `/booking/${trip.slug}`;
  const [activeTab, setActiveTab] = useState("overview");
  const [mapOpen, setMapOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [comparedIds, setComparedIds] = useState<string[]>([]);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollingUp, setScrollingUp] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const currentY = window.scrollY;
      const footerTop = document.querySelector("footer")?.getBoundingClientRect().top ?? Infinity;
      setShowScrollTop(currentY > 400 && footerTop > window.innerHeight);

      if (currentY <= 10) {
        setScrollingUp(false);
        lastY = currentY;
      } else if (Math.abs(currentY - lastY) >= 4) {
        setScrollingUp(currentY < lastY);
        lastY = currentY;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = [
      ...new Set(
        SECTION_TABS.map(({ target }) => document.getElementById(target)).filter(
          (section): section is HTMLElement => section !== null,
        ),
      ),
    ];

    const observer = new IntersectionObserver(
      () => {
        const marker = 72;
        const measuredSections = sections.map((section) => ({
          section,
          rect: section.getBoundingClientRect(),
        }));
        const currentSection =
          measuredSections
            .filter(({ rect }) => rect.top <= marker && rect.bottom > marker)
            .sort((a, b) => b.rect.top - a.rect.top)[0]?.section ??
          measuredSections.sort(
            (a, b) =>
              Math.abs(a.rect.top - marker) - Math.abs(b.rect.top - marker),
          )[0]?.section;

        if (!currentSection) return;

        const currentTab =
          SECTION_TABS.find((tab) => tab.id === currentSection.id) ??
          SECTION_TABS.find((tab) => tab.target === currentSection.id);
        if (currentTab) setActiveTab(currentTab.id);
      },
      { rootMargin: "-72px 0px -55% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (tabId: string, sectionId: string) => {
    setActiveTab(tabId);
    const el = document.getElementById(sectionId);
    if (el) {
      const top = window.scrollY + el.getBoundingClientRect().top - 72;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const toggleCompare = (id: string) => {
    setComparedIds((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : prev.length < 3
          ? [...prev, id]
          : prev,
    );
  };

  return (
    <>
      <Detailhero
        title={trip.title}
        summary={trip.overview?.[0]}
        duration={trip.duration}
        difficulty={trip.difficulty}
        image={trip.image}
      />
      <div id="trek-details-section" className="w-full bg-white">
      {/* Trek title */}
      <div className="border-b border-slate-100 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 md:min-h-[76px] md:flex-row md:items-center md:justify-between lg:px-8">
          <h2 className="font-oswald text-2xl font-bold leading-tight text-[#1C1C1C] sm:text-3xl">
            {trip.title}
          </h2>
          <div className="flex items-center justify-between gap-4 sm:justify-end sm:gap-7">
            <button
              type="button"
              onClick={() => scrollToSection("reviews", "reviews")}
              className="inline-flex items-center gap-2 whitespace-nowrap font-sans text-sm text-sky-600 underline-offset-2 hover:underline"
            >
              <span
                className="flex items-center gap-0.5"
                aria-label={
                  trip.rating.count
                    ? `Rated ${trip.rating.average.toFixed(1)} out of 5`
                    : "No ratings yet"
                }
              >
                {Array.from({ length: 5 }, (_, index) => (
                  <Star
                    key={index}
                    aria-hidden="true"
                    className={`h-4 w-4 text-[#fdbe01] ${
                      index < Math.round(trip.rating.average) ? "fill-[#fdbe01]" : "fill-none"
                    }`}
                    strokeWidth={1.8}
                  />
                ))}
              </span>
              <span>{trip.rating.count} reviews</span>
            </button>
            <Button
              href={bookingHref}
              variant="primary"
              className="h-12! shrink-0 px-6! font-semibold!"
            >
              Book Now
            </Button>
          </div>
        </div>
      </div>

      {/* Sticky section navigation */}
      <div
        className={`sticky z-20 border-b border-slate-200 bg-slate-50 transition-[top] duration-300 ease-in-out ${
          scrollingUp ? "top-16" : "top-0"
        }`}
      >
        <nav
          aria-label="Trek sections"
          className="no-scrollbar mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4 py-1.5 sm:px-6 lg:px-8"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => scrollToSection(tab.id, tab.target)}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-2 px-3 py-2 font-sans text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:px-4 ${
                  isActive
                    ? "bg-[#dce7f0] text-[#1C1C1C]"
                    : "text-slate-700 hover:bg-white hover:text-[#1C1C1C]"
                }`}
              >
                <Icon aria-hidden="true" className="h-4 w-4 text-slate-500" strokeWidth={1.8} />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Main Content + Sticky Sidebar */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-16 lg:col-span-8">
            <DetailsOverview
              facts={trip.facts}
              overviewTitle={trip.overviewTitle}
              overview={trip.overview}
              highlights={trip.highlights}
              gallery={trip.gallery}
            />
            <TripNotices notices={trip.notices} />
            <DetailsItinerary days={trip.shortItinerary} />
            <DetailsInclusions included={trip.included} excluded={trip.excluded} />
            {/* <DatesAvailability
              durationDays={trip.durationDays}
              maxTravelers={trip.maxTravelers}
              bookingHref={bookingHref}
              departures={trip.departures}
              pricingTiers={trip.pricingTiers}
              allowPrivate={trip.allowPrivate}
            /> */}
            <DetailedItinerary days={trip.itinerary} />
            <TripInfoSections sections={trip.infoSections} />
            <TripAddOns
              addOns={trip.addOns}
              currency={trip.priceValue?.currency}
              bookingHref={bookingHref}
            />
            <DetailsGearAndSeasons categories={trip.gear} />
            <TripSeasons seasons={trip.seasons} />
            <DetailsFaqAndReviews
              faqs={trip.faqs}
              reviews={trip.reviews}
              rating={trip.rating}
              video={trip.video}
            />
            <TripConclusion html={trip.conclusion} />
          </div>

          <DetailsSidebar
            onOpenInquiry={() => setInquiryOpen(true)}
            onOpenMap={trip.routeMap ? () => setMapOpen(true) : undefined}
            title={trip.title}
            price={trip.price}
            duration={trip.duration}
            maxAltitude={trip.maxAltitude}
            bookingHref={bookingHref}
          />
        </div>

        {/* Trip Resources: real files from Dashboard → Downloads */}
        <TripDownloads downloads={trip.downloads} title={trip.title} />

        {/* Related Packages */}
        {trip.related.length > 0 && (
        <section
          id="conclusion"
          aria-label="Related Treks"
          className="mt-20 border-t border-slate-200/80 pt-14"
        >
          <DetailsSectionHeader
            eyebrow="Continue Exploring"
            title="Related Himalayan Treks"
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {trip.related.map((trek) => (
              <TrekkingCard
                key={trek.title}
                title={trek.title}
                location={trek.location ?? trek.region ?? "Nepal"}
                elevation={trek.elevation ?? trek.maxAltitude ?? ""}
                duration={trek.duration}
                distance="—"
                difficulty={trek.difficulty}
                difficultyScale={3}
                image={trek.image}
                imageAlt={trek.title}
                href="/trekking/upper-mustang"
              />
            ))}
          </div>
        </section>
        )}


      </div>

      {mapOpen && trip.routeMap && (
        <RouteMapModal
          title={trip.title}
          image={trip.routeMap}
          onClose={() => setMapOpen(false)}
        />
      )}
      {inquiryOpen && (
        <InquiryModal
          title={trip.title}
          packageId={trip.packageId}
          onClose={() => setInquiryOpen(false)}
        />
      )}

      {showScrollTop && (
        <button
          type="button"
          aria-label="Scroll to top"
          onClick={() => (lenis ? lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" }))}
          className="fixed bottom-6 left-6 z-30 flex h-11 w-11 cursor-pointer items-center justify-center bg-primary text-white shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <ArrowUp aria-hidden="true" className="h-5 w-5" />
        </button>
      )}
      </div>
    </>
  );
}
