import Image from "next/image";
import Link from "next/link";

const journeys = [
  {
    title: "Everest Base Camp",
    region: "Everest Region",
    image: "/mingmar%20images/ebc-view.jpeg",
    alt: "Tents and glacier beneath the mountains at Everest Base Camp.",
  },
  {
    title: "Tilicho Lake",
    region: "Annapurna Region",
    image: "/mingmar%20images/tilicho.jpeg",
    alt: "A turquoise alpine lake surrounded by snow-covered peaks.",
  },
  {
    title: "Namche Bazaar",
    region: "Everest Region",
    image: "/mingmar%20images/namche-bazar.webp",
    alt: "Namche Bazaar nestled beneath the Himalayan mountains.",
  },
];



export default function Discover() {
  return (
    <div className="bg-[#FFF8E6] text-black">
     

      <section
        aria-labelledby="journeys-heading"
        className="px-5 py-16 text-center sm:px-8 sm:py-20 lg:px-16"
        id="journeys"
      >
        <div className="mx-auto max-w-2xl">
          <h2
            className="font-mono text-2xl font-medium sm:text-3xl"
            id="journeys-heading"
          >
            Discover Nepal
          </h2>
          <p className="mt-4 text-sm leading-6 text-black/60 sm:text-base sm:leading-7">
            We create thoughtful journeys through the Himalayas, connecting
            travelers with the landscapes, local cultures, and people that make
            each experience meaningful.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-3">
          {journeys.map((journey) => (
            <article
              className="relative aspect-[3/4] overflow-hidden"
              key={journey.title}
            >
              <Image
                alt={journey.alt}
                className="object-cover"
                fill
                sizes="(max-width: 639px) 100vw, 33vw"
                src={journey.image}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C]/70 
                via-[#1C1C1C]/5 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 text-left">
                <p className="text-xs text-white/75">{journey.region}</p>
                <h3 className="mt-1 font-mono text-base font-medium text-white sm:text-lg">
                  {journey.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
