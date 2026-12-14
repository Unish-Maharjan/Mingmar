import Button from "@/components/ui/Button";

export default function TripOverview() {
  return (
    <section className="grid gap-8 py-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16 lg:py-16" id="overview">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">The journey</p>
        <h2 className="mt-2 text-3xl font-bold text-[#1C1C1C] sm:text-4xl">A trek into the hidden kingdom</h2>
        <p className="mt-5 max-w-3xl text-base leading-7 text-[#666666]">
          Upper Mustang sits north of the Annapurna and Dhaulagiri ranges, where dry valleys and old trade routes connect remote settlements. This 16-day journey links Kagbeni, Lo Manthang, and villages across the Mustang landscape, with time to explore its monasteries and cave sites.
        </p>
        <p className="mt-4 max-w-3xl text-base leading-7 text-[#666666]">
          The route combines road travel, a flight to Jomsom, and several days on foot. Expect a varied itinerary with cultural stops, high passes, and long walking days.
        </p>
      </div>
      <aside className="h-fit border border-[#E5E5E5] bg-white p-6">
        <h3 className="text-xl font-semibold text-[#1C1C1C]">Plan your Upper Mustang trek</h3>
        <p className="mt-3 text-sm leading-6 text-[#666666]">Talk with the team about your dates, group, and trip details.</p>
        <Button className="mt-5 w-full" href="/customize-trip">Customize your trip</Button>
      </aside>
    </section>
  );
}
