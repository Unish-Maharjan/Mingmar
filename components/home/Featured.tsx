import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const destinations = [
  {
    name: "Everest Base Camp",
    region: "Everest Region",
    image: "/mingmar%20images/ebc-view.jpeg",
    imageAlt: "Tents and glacier beneath the mountains at Everest Base Camp",
  },
  {
    name: "Annapurna Base Camp",
    region: "Annapurna Region",
    image: "/mingmar%20images/annapurna.jpg.jpeg",
    imageAlt: "Snow-covered Annapurna peaks above a mountain valley",
  },
  {
    name: "Langtang Valley",
    region: "Langtang Region",
    image: "/mingmar%20images/lantang.jpeg",
    imageAlt: "A traveler facing snow-covered Himalayan peaks",
  },
  {
    name: "Manaslu Circuit",
    region: "Manaslu Region",
    image: "/mingmar%20images/manaslu.jpeg",
    imageAlt: "A turquoise lake surrounded by the Manaslu mountains",
  },
  {
    name: "Upper Mustang",
    region: "Mustang Region",
    image: "/mingmar%20images/upper-mustang.jpeg",
    imageAlt: "Rocky cliffs and a village landscape in Upper Mustang",
  },
  {
    name: "Mardi Himal Trek",
    region: "Annapurna Region",
    image: "/mingmar%20images/mardi-himal.jpeg",
    imageAlt: "A trekker walking toward a Himalayan peak",
  },
];

export default function Featured() {
  return (
    <section className="bg-[#f5f5f5] py-20 sm:py-24">
      <div className="mx-auto max-w-[1460px]  px-5 sm:px-8 lg:px-16">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-[#1A1A1A]">
            Featured Destinations
          </h2>
          <Link
            className="inline-flex items-center gap-2 text-sm font-medium text-[#1A1A1A] hover:text-primary"
            href="/trekking"
          >
            See more
            <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((destination) => (
            <article key={destination.name}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-[#F5F5F5]">
                <Image
                  alt={destination.imageAlt}
                  className="object-cover"
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  src={destination.image}
                />
              </div>
              <p className="mt-3 text-xs text-[#666666]">
                {destination.region}
              </p>
              <h3 className="mt-1 text-base font-semibold text-[#1A1A1A]">
                {destination.name}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}