import Image from "next/image";
import { Clock, Compass, MapPin } from "lucide-react";

export default function Detailhero({
  title = "Everest Base Camp Trek",
  summary = "Journey through Sherpa villages, ancient monasteries, and dramatic high-altitude valleys to the foot of the world's highest peak.",
  location = "Khumbu, Nepal",
  duration = "14 Days",
  difficulty = "Moderate – Challenging",
  image = "/images/hero.webp",
}: {
  title?: string;
  summary?: string;
  location?: string;
  duration?: string;
  difficulty?: string;
  image?: string;
}) {
  return (
    <section
      aria-label={title}
      className="relative flex min-h-[72svh] w-full items-end overflow-hidden bg-[#1C1C1C] text-white"
    >
      <Image
        src={image}
        alt={`${title} – Himalayan landscape`}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-black/75 via-black/35 via-45% to-black/85"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-r from-black/65 via-black/25 via-55% to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-[5%] pt-32 pb-14 sm:pb-18">
        <h1 className="max-w-3xl font-oswald text-4xl font-bold uppercase leading-[1.02] tracking-tight text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-white/90 sm:text-lg">
          {summary}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-sans text-sm text-white/90">
          <span className="inline-flex items-center gap-2">
            <MapPin aria-hidden="true" className="h-4 w-4 text-primary" />
            {location}
          </span>
          <span className="inline-flex items-center gap-2">
            <Clock aria-hidden="true" className="h-4 w-4 text-primary" />
            {duration}
          </span>
          <span className="inline-flex items-center gap-2">
            <Compass aria-hidden="true" className="h-4 w-4 text-primary" />
            {difficulty}
          </span>
        </div>
      </div>
    </section>
  );
}
