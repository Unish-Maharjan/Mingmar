import { SHORT_ITINERARY, type ShortItineraryDay } from "./everestData";

export default function DetailsItinerary({
  days = SHORT_ITINERARY,
}: {
  days?: ShortItineraryDay[];
}) {
  if (!days.length) return null;
  return (
    <section id="itinerary" className="scroll-mt-24">
      <div className="mb-8 sm:mb-10">
        <h2 className="font-sans text-3xl font-bold tracking-tight text-[#1C1C1C] sm:text-4xl">
          Short Itinerary
        </h2>
      </div>

      <ol>
        {days.map((day) => (
          <li
            key={day.day}
            className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-4 border-b border-slate-200 py-5 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-8"
          >
            <span className="font-sans text-lg font-bold text-[#1C1C1C] sm:text-xl">
              Day {day.day}
            </span>
            <p className="font-sans text-base leading-relaxed text-black sm:text-lg">
              {day.title}
              {day.description ? `. ${day.description}` : ""}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
