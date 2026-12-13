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
    <section className="bg-[#F5F5F5] py-20 sm:py-24">
      <div className="mx-auto max-w-[1460px]  px-5 sm:px-8 lg:px-16">
        <div className="mb-8 flex items-center justify-between gap-4">
          <h2 className="text-2xl font-semibold text-[#1A1A1A]">
            Testimonials
          </h2>
          <div className="flex gap-2">
            <button
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E5E5] bg-white text-[#1A1A1A] hover:bg-[#F5F5F5]"
              onClick={() => swiperRef.current?.slidePrev()}
              type="button"
            >
              <ArrowLeft aria-hidden="true" size={18} />
            </button>
            <button
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E5E5] bg-white text-[#1A1A1A] hover:bg-[#F5F5F5]"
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
            <SwiperSlide key={testimonial.id}>
              <article className="relative mt-10 flex h-full min-h-[360px] flex-col items-center rounded-md bg-white px-6 pb-6 pt-14 text-center">
                <div className="absolute -top-10 left-1/2 h-20 w-20 -translate-x-1/2 overflow-hidden rounded-full border-4 border-[#F5F5F5]">
                  <Image
                    alt=""
                    className="h-full w-full object-cover"
                    height={80}
                    src={testimonial.image}
                    width={80}
                  />
                </div>
                <div
                  aria-label={`${testimonial.rating} out of 5 stars`}
                  className="mb-4 flex gap-1 text-primary"
                  role="img"
                >
                  {Array.from({ length: testimonial.rating }, (_, index) => (
                    <Star
                      aria-hidden="true"
                      fill="currentColor"
                      key={index}
                      size={16}
                    />
                  ))}
                </div>
                <blockquote className="text-sm leading-6 text-[#666666]">
                  {testimonial.text}
                </blockquote>
                <div className="mt-auto pt-6">
                  <h3 className="text-lg font-semibold text-[#1A1A1A]">
                    {testimonial.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#666666]">
                    {testimonial.location} · {testimonial.trip}
                  </p>
                  <p className="mt-2 text-xs text-[#666666]">
                    {testimonial.date}
                  </p>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
