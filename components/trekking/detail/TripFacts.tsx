import { Clock3, Footprints, Mountain, TrendingUp } from "lucide-react";

const facts = [
  { label: "Duration", value: "16 days", icon: Clock3 },
  { label: "Distance", value: "140 km", icon: Footprints },
  { label: "Max altitude", value: "4,280 m", icon: Mountain },
  { label: "Trip grade", value: "Easy to moderate", icon: TrendingUp },
];

export default function TripFacts() {
  return (
    <section aria-label="Trip facts" className="mx-auto -mt-6 relative z-10 max-w-[1280px] px-5 sm:px-8 lg:px-12">
      <dl className="grid grid-cols-2 border border-[#E5E5E5] bg-white sm:grid-cols-4">
        {facts.map(({ label, value, icon: Icon }) => (
          <div className="flex items-center gap-3 border-b border-[#E5E5E5] px-4 py-5 last:border-b-0 sm:border-b-0 sm:border-r sm:px-6 sm:last:border-r-0" key={label}>
            <Icon aria-hidden="true" className="shrink-0 text-primary" size={20} strokeWidth={1.7} />
            <div>
              <dt className="text-xs text-[#666666]">{label}</dt>
              <dd className="mt-1 text-sm font-semibold text-[#1C1C1C]">{value}</dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  );
}
