"use client";

import { Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import Button from "@/components/ui/Button";
import TrekkingCard from "@/components/ui/Trekkingcard";
import { trekkingPackages } from "@/components/trekking/trekkingPackages";

const featuredTreks = trekkingPackages.slice(0, 6);

export default function Featured() {
  return (
    <section className=" py-20 sm:py-24">
      <div className="mx-auto max-w-[1460px]  px-5 sm:px-8 lg:px-16">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-3xl font-bold text-[#1C1C1C] sm:text-4xl">
            Featured Destinations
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
            {featuredTreks.map((trek) => (
              <SwiperSlide key={trek.href}>
                <TrekkingCard {...trek} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="hidden grid-cols-1 gap-x-6 gap-y-10 sm:grid sm:grid-cols-2 lg:grid-cols-3">
          {featuredTreks.map((trek) => (
            <TrekkingCard key={trek.href} {...trek} />
          ))}
        </div>
      </div>
    </section>
  );
}
