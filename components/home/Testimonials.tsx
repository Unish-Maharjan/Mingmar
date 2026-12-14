"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import type { Swiper as SwiperInstance } from "swiper";
import { A11y, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const testimonials = [
  {
    id: 1,
    name: "James Anderson",
    country: "United Kingdom",
    location: "London, UK",
    image: "/mingmar%20images/mingmar.jpeg",
    rating: 5,
    date: "October 2026",
    text: "Working with Deutsch Mingmar was an excellent experience. The entire journey was well organized, communication was clear, and every detail was handled professionally. I would happily recommend the experience to anyone visiting Nepal.",
    trip: "Everest Base Camp Trek",
  },
  {
    id: 2,
    name: "Sophie Williams",
    country: "Australia",
    location: "Sydney, Australia",
    image: "/mingmar%20images/mingmar.jpeg",
    rating: 5,
    date: "September 2026",
    text: "Nepal was everything I hoped for and more. The team made the entire experience comfortable and memorable. Their knowledge of the mountains and genuine hospitality made a huge difference.",
    trip: "Annapurna Base Camp Trek",
  },
  {
    id: 3,
    name: "Michael Thompson",
    country: "United States",
    location: "California, USA",
    image: "/mingmar%20images/mingmar.jpeg",
    rating: 5,
    date: "August 2026",
    text: "From the first conversation to the final day, everything felt thoughtfully planned. The team was supportive, knowledgeable, and always willing to help. An unforgettable experience in the Himalayas.",
    trip: "Manaslu Circuit Trek",
  },
  {
    id: 4,
    name: "Emma Laurent",
    country: "France",
    location: "Paris, France",
    image: "/mingmar%20images/mingmar.jpeg",
    rating: 5,
    date: "July 2026",
    text: "What stood out most was the personal attention and warm hospitality. I felt supported throughout the journey and got to experience Nepal beyond what I had imagined. Truly a special adventure.",
    trip: "Langtang Valley Trek",
  },
];

export default function Testimonials() {
  const swiperRef = useRef<SwiperInstance | null>(null);

  return (
    <section className="bg-[#FFF8E6] py-20 sm:py-24">
      <div className="mx-auto max-w-[1460px]  px-5 sm:px-8 lg:px-16">
        <div className="mb-8 flex items-center justify-between gap-4">
          <h2 className="text-3xl font-bold text-[#1C1C1C] sm:text-4xl">
            Testimonials
          </h2>
          <div className="flex gap-2">
            <button
              aria-label="Previous testimonial"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E5E5E5] bg-white text-[#1C1C1C] transition-colors hover:border-primary hover:bg-primary"
              onClick={() => swiperRef.current?.slidePrev()}
              type="button"
            >
              <ArrowLeft aria-hidden="true" size={18} />
            </button>
            <button
              aria-label="Next testimonial"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E5E5E5] bg-white text-[#1C1C1C] transition-colors hover:border-primary hover:bg-primary"
              onClick={() => swiperRef.current?.slideNext()}
              type="button"
            >
              <ArrowRight aria-hidden="true" size={18} />
            </button>
          </div>
        </div>

        <Swiper
          aria-label="Traveler testimonials"
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          keyboard={{ enabled: true, onlyInViewport: true }}
          loop
          modules={[A11y, Keyboard]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          slidesPerView={1}
          spaceBetween={24}
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide className="h-auto" key={testimonial.id}>
              <article className="flex h-full min-h-[320px] flex-col justify-between border border-[#E5E5E5] bg-white p-7 sm:p-8">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      aria-label={`${testimonial.rating} out of 5 stars`}
                      className="flex gap-1 text-primary"
                      role="img"
                    >
                      {Array.from({ length: testimonial.rating }, (_, index) => (
                        <Star
                          aria-hidden="true"
                          fill="currentColor"
                          key={index}
                          size={15}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-[#666666]">
                      {testimonial.date}
                    </span>
                  </div>

                  <blockquote className="mt-5 text-sm leading-7 text-[#1C1C1C] sm:text-base">
                    &ldquo;{testimonial.text}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-6 flex items-center gap-3.5 border-t border-[#E5E5E5] pt-5">
                  <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[#E5E5E5]">
                    <Image
                      alt=""
                      className="h-full w-full object-cover"
                      height={44}
                      src={testimonial.image}
                      width={44}
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold text-[#1C1C1C]">
                      {testimonial.name}
                    </h3>
                    <p className="truncate text-xs text-[#666666]">
                      {testimonial.location} · {testimonial.trip}
                    </p>
                  </div>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
