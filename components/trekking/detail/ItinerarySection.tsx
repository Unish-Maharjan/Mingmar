import { ChevronDown } from "lucide-react";
import { mustangItinerary } from "./mustangItinerary";

export default function ItinerarySection() {
  return (
    <section className="py-12 sm:py-16" id="itinerary">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Day by day</p>
        <h2 className="mt-2 text-3xl font-bold text-[#1C1C1C] sm:text-4xl">16-day itinerary</h2>
        <p className="mt-3 text-sm leading-6 text-[#666666]">A sample route through Upper Mustang. Daily walking times and conditions can vary.</p>
      </div>
      <div className="mt-7 border-t border-[#E5E5E5]">
        {mustangItinerary.map((item, index) => (
          <details className="group border-b border-[#E5E5E5]" key={item.day} open={index === 0}>
            <summary className="flex cursor-pointer list-none items-center gap-4 py-5 text-[#1C1C1C]">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-primary text-sm font-semibold">{String(item.day).padStart(2, "0")}</span>
              <span className="flex-1 text-base font-semibold sm:text-lg">{item.title}</span>
              <ChevronDown aria-hidden="true" className="shrink-0 text-[#666666] transition-transform group-open:rotate-180" size={18} />
            </summary>
            <p className="pb-5 pl-[3.25rem] pr-8 text-sm leading-6 text-[#666666]">{item.detail}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
