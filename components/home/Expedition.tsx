"use client";

import { Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import TrekkingCard from "@/components/ui/Trekkingcard";
import { expeditionPackages } from "@/components/expeditions/expeditionPackages";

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
            {expeditionPackages.map((expedition) => (
              <SwiperSlide key={expedition.href}>
                <TrekkingCard {...expedition} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="hidden grid-cols-1 gap-6 md:grid md:grid-cols-2 lg:grid-cols-3">
          {expeditionPackages.map((expedition) => (
            <TrekkingCard key={expedition.href} {...expedition} />
          ))}
        </div>
      </div>
    </section>
  );
}
