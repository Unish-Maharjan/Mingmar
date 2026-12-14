"use client";

import Image from "next/image";
import Link from "next/link";
import { Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

const expeditions = [
  {
    id: "everest-expedition",
    name: "Everest Expedition",
    region: "Everest Region",
    image: "/mingmar%20images/everest-1.jpeg",
    imageAlt: "The Everest massif glowing at sunset",
  },
  {
    id: "kanchenjunga-expedition",
    name: "Kanchenjunga Expedition",
    region: "Eastern Nepal",
    image: "/mingmar%20images/kanchan.jpeg",
    imageAlt: "Snow-covered peaks in the Kanchenjunga region at sunset",
  },
  {
    id: "himalayan-peak-climbing",
    name: "Himalayan Peak Climbing",
    region: "Nepal Himalaya",
    image: "/mingmar%20images/mountain-1.jpeg",
    imageAlt: "A snow-covered Himalayan peak beneath a clear blue sky",
  },
];

export default function Expedition() {
  return (
    <section
      aria-labelledby="expeditions-heading"
      className="bg-[#FFF8E6] py-20 sm:py-24"
      id="expeditions"
    >
      <div className="mx-auto max-w-[1460px]  px-5 sm:px-8 lg:px-16">
        <h2
          className="mb-8 text-3xl font-bold text-[#1C1C1C] sm:text-4xl"
          id="expeditions-heading"
        >
          Himalayan Expeditions
        </h2>

        <div className="md:hidden">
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
            {expeditions.map((expedition) => (
              <SwiperSlide key={expedition.name}>
                <Link className="group block" href="/expeditions">
                  <article id={expedition.id}>
                    <div className="relative aspect-[3/4] overflow-hidden rounded-md bg-[#FFF8E6]">
                      <Image
                        alt={expedition.imageAlt}
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        fill
                        sizes="100vw"
                        src={expedition.image}
                      />
                    </div>
                    <p className="mt-4 text-xs text-[#666666]">{expedition.region}</p>
                    <h3 className="mt-1 text-xl font-semibold text-[#1C1C1C] group-hover:text-primary">
                      {expedition.name}
                    </h3>
                  </article>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="hidden grid-cols-1 gap-6 md:grid md:grid-cols-2 lg:grid-cols-3">
          {expeditions.map((expedition) => (
            <Link className="group block" href="/expeditions" key={expedition.name}>
              <article id={expedition.id}>
                <div className="relative aspect-[3/4] overflow-hidden rounded-md bg-[#FFF8E6]">
                  <Image
                    alt={expedition.imageAlt}
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    src={expedition.image}
                  />
                </div>
                <p className="mt-4 text-xs text-[#666666]">{expedition.region}</p>
                <h3 className="mt-1 text-xl font-semibold text-[#1C1C1C] group-hover:text-primary">
                  {expedition.name}
                </h3>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
