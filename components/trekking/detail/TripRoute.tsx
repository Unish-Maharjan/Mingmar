const routeStops = [
  "Kathmandu",
  "Pokhara",
  "Jomsom",
  "Kagbeni",
  "Lo Manthang",
  "Yara",
  "Jomsom",
  "Pokhara",
  "Kathmandu",
];

export default function TripRoute() {
  return (
    <section className="border-b border-[#E5E5E5] py-12 sm:py-16" id="route">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Route overview</p>
      <h2 className="mt-2 text-3xl font-bold text-[#1C1C1C] sm:text-4xl">The route</h2>
      <ol className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-medium text-[#1C1C1C]">
        {routeStops.map((stop, index) => (
          <li className="flex items-center gap-3" key={`${stop}-${index}`}>
            <span className="border border-[#E5E5E5] bg-white px-3 py-2">{stop}</span>
            {index < routeStops.length - 1 && <span aria-hidden="true" className="text-primary">→</span>}
          </li>
        ))}
      </ol>
    </section>
  );
}
