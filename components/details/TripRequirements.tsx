import DetailsSectionHeader from "./DetailsSectionHeader";
import { GEAR_CATEGORIES, type GearCategory } from "./everestData";

export default function DetailsGearAndSeasons({
  categories = GEAR_CATEGORIES,
}: {
  categories?: GearCategory[];
}) {
  if (!categories.length) return null;
  return (
    <>
      {/*  Gear & Packing Checklist  */}
      <section id="gear" className="scroll-mt-24">
        <DetailsSectionHeader eyebrow="" title="Essential Gear & Packing List" />

        <div className="">
          {categories.map((category) => (
            <div
              key={category.title}
              className="mt-10"
            >
              <h3 className="border-b border-slate-200 pb-3 text-xl font-semibold text-[#1C1C1C] sm:text-2xl">
                {category.title}
              </h3>

              <ul className="mt-4 list-disc space-y-2.5 pl-5 text-base leading-relaxed text-slate-700 marker:text-[#1C1C1C] sm:text-lg sm:leading-8">
                {category.items.map((gear) => (
                  <li key={gear}>{gear}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}