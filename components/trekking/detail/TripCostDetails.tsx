import Button from "@/components/ui/Button";

export default function TripCostDetails() {
  return (
    <section className="grid gap-5 border-b border-[#E5E5E5] py-12 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:py-16" id="cost-details">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Cost details</p>
        <h2 className="mt-2 text-3xl font-bold text-[#1C1C1C] sm:text-4xl">Request current pricing</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-[#666666]">
          Contact our team for current pricing and a clear breakdown of what is included in your trip.
        </p>
      </div>
      <Button href="/contact">Ask about this trek</Button>
    </section>
  );
}
