"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import Button from "@/components/ui/Button";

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

export default function TopDetination() {
  return (
    <section className="bg-[#FFF8E6] py-20 sm:py-24">
      <div className="mx-auto max-w-[1460px] px-5 sm:px-8 lg:px-16">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-3xl font-bold text-[#1C1C1C] sm:text-4xl">
            Top Destinations
          </h2>
          <Button
            className="shrink-0 gap-2 px-4 py-2 text-xs sm:px-8 sm:py-3.5 sm:text-base"
            href="/trekking"
          >
            See more
           
          </Button>
        </div>

        <div className="sm:hidden">
          <Swiper
            className="!pb-12 [&_.swiper-pagination]:!bottom-0"
            modules={[Pagination]}
            pagination={{ clickable: true }}
            slidesPerView={1}
            spaceBetween={16}
            style={
              {
                "--swiper-pagination-color": "var(--primary)",
              } as React.CSSProperties
            }
          >
            {destinations.map((destination) => (
              <SwiperSlide key={destination.name}>
                <Link className="group block" href="/trekking">
                  <article>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-[#FFF8E6]">
                      <Image
                        alt={destination.imageAlt}
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        fill
                        sizes="100vw"
                        src={destination.image}
                      />
                    </div>
                    <p className="mt-3 text-xs text-[#666666]">
                      {destination.region}
                    </p>
                    <h3 className="mt-1 text-base font-semibold text-[#1C1C1C] group-hover:text-primary">
                      {destination.name}
                    </h3>
                  </article>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="hidden grid-cols-1 gap-x-6 gap-y-10 sm:grid sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((destination) => (
            <Link className="group block" href="/trekking" key={destination.name}>
              <article>
                <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-[#FFF8E6]">
                  <Image
                    alt={destination.imageAlt}
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    src={destination.image}
                  />
                </div>
                <p className="mt-3 text-xs text-[#666666]">
                  {/* {destination.region} */}
                </p>
                <h3 className="mt-1 text-2xl font-semibold text-[#1C1C1C] group-hover:text-primary">
                  {destination.name}
                </h3>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
